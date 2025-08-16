const { User, RefreshToken } = require('../models');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();
const {OAuth2Client} = require('google-auth-library');
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
const { successResponse, errorResponse } = require('../utils/response');
const hashPassword = require('../utils/hashPassword');
const emailService = require('../services/emailService');
const logger = require('../utils/logger');

const generateToken = (payload, expiresIn = process.env.ACCESS_TOKEN_EXPIRY) => {
    return jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, { expiresIn });
};

const generateRefreshToken = (payload, expiresIn = process.env.REFRESH_TOKEN_EXPIRY) => {
    return jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET, {expiresIn});
};

// controllers/authController.js
const signup = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Kiểm tra tồn tại
        const [existEmail, existUsername] = await Promise.all([
            User.findOne({ where: { email } }),
            User.findOne({ where: { username } })
        ]);
        if (existEmail) return errorResponse(res, 400, "Email đã được sử dụng!");
        if (existUsername) return errorResponse(res, 400, "Tên đã được sử dụng!");

        // Hash password
        const hashedPassword = await hashPassword(password);

        // Tạo user
        const newUser = await User.create({
            username,
            email,
            password_hash: hashedPassword,
            created_at: new Date(),
            updated_at: new Date()
        });

        // Tạo token xác thực
        const token = generateToken({
            userId: newUser.user_id,
            email: newUser.email,
            type: 'email_verification'
        }, '1d');

        const verificationLink = `${process.env.BACKEND_URL}/api/auth/verify/${token}`;

        // Gửi email (nên dùng queue)
        emailService.send(
            'verificationEmail',
            newUser.email,
            { name: newUser.username, verification_link: verificationLink },
            'Xác thực tài khoản!'
        ).catch(err => logger.error('Lỗi gửi email:', err.message));

        logger.info("Người dùng đăng ký thành công", { userId: newUser.user_id, email: newUser.email });
        return successResponse(res, 201, "Đăng ký thành công! Vui lòng kiểm tra email để xác thực.");
    } catch (error) {
        logger.error("Lỗi đăng ký", { error: error.message, stack: error.stack });
        return errorResponse(res, 500, "Đăng ký thất bại, vui lòng thử lại sau");
    }
};

const signin = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ where: { email } });
        if (!user) return errorResponse(res, 400, "Email hoặc mật khẩu không chính xác!");

        const isPasswordValid = await bcrypt.compare(password, user.password_hash);
        if (!isPasswordValid) return errorResponse(res, 400, "Email hoặc mật khẩu không chính xác!");
        if (!user.verify) return errorResponse(res, 403, "Vui lòng xác thực tài khoản!");

        const token = generateToken({ userId: user.user_id, email: user.email, role_id: user.role_id }, '15m');
        const refreshToken = generateRefreshToken({ userId: user.user_id }, '7d');

        await RefreshToken.create({
            token: refreshToken,
            user_id: user.user_id,
            userAgent: req.headers['user-agent'],
            ipAddress: req.ip,
            expireAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        });

        await User.update(
            { last_login_at: new Date() },
            { where: { user_id: user.user_id } }
        );

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: "Lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        logger.info("Người dùng đăng nhập thành công", { userId: user.user_id });
        return successResponse(res, 200, "Đăng nhập thành công!", {
            user: {
                user_id: user.user_id,
                username: user.username,
                email: user.email,
                phone: user.phone,
                avatar: user.avatar,
                role_id: user.role_id,
                dob: user.dob
            },
            token
        });
    } catch (error) {
        logger.error("Lỗi đăng nhập", { error: error.message, stack: error.stack });
        return errorResponse(res, 500, "Lỗi máy chủ, vui lòng thử lại sau!");
    }
};

const verify = async (req, res) => {
    try {
        const { token } = req.params;

        if (!token) {
            logger.warn("Auth/Xác thực: Token không tồn tại!", { ip: req.ip });
            return errorResponse(res, 400, "Token không tồn tại!");
        }

        let decoded;
        try {
            decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

            if (decoded.type !== 'email_verification') {
                logger.warn("Auth/Xác thực: Token không đúng loại!", { ip: req.ip });
                return errorResponse(res, 400, "Token không phù hợp cho xác thực!");
            }
        } catch (error) {
            logger.warn("Auth/Xác thực: Token không hợp lệ!", { error: error.message, ip: req.ip });
            return errorResponse(res, 400, error.name === 'TokenExpiredError' ? "Token đã hết hạn!" : "Token không hợp lệ!");
        }

        const user = await User.findByPk(decoded.userId);

        if (!user) {
            logger.warn("Auth/Xác thực: Người dùng không tồn tại!", { userId: decoded.userId, ip: req.ip });
            return errorResponse(res, 404, "Người dùng không tồn tại!");
        }

        if (user.verify) {
            logger.info("Auth/Xác thực: Người dùng đã xác thực!", { userId: user.user_id, email: user.email });
            return successResponse(res, 200, "Tài khoản đã được xác thực!");
        }

        await User.update(
            { verify: true, updated_at: new Date() },
            { where: { user_id: user.user_id } }
        );

        logger.info("Auth/Xác thực: Thành công!", { userId: user.user_id, email: user.email, ip: req.ip });

        const loginLink = `${process.env.BACKEND_URL}/api/auth/signin`;

        // Gửi email chào mừng
        try {
            await emailService.send(
                'welcomeEmail',
                user.email,
                { name: user.username, login_link: loginLink },
                'Chào mừng bạn đến với VD_Store!'
            );
            logger.info("Auth/Xác thực: Email chào mừng đã gửi!", { userId: user.user_id, email: user.email });
        } catch (err) {
            logger.error("Auth/Xác thực: Lỗi gửi email chào mừng!", { error: err.message, ip: req.ip });
        }

        return successResponse(res, 200, "Xác thực tài khoản thành công!");
    } catch (error) {
        logger.error("Auth/Xác thực: Lỗi máy chủ!", { error: error.message, stack: error.stack, ip: req.ip });
        return errorResponse(res, 500, "Lỗi máy chủ, vui lòng thử lại sau!");
    }
};


const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            logger.warn("Auth/Quên mật khẩu: Email không được để trống!", { ip: req.ip });
            return errorResponse(res, 400, "Email là bắt buộc!");
        }

        // Tìm user
        const user = await User.findOne({ where: { email } });
        if (!user) {
            logger.warn("Auth/Quên mật khẩu: Người dùng không tồn tại!", { email, ip: req.ip });
            return errorResponse(res, 404, "Người dùng không tồn tại!");
        }

        // Tạo token reset password
        const token = generateToken({
            userId: user.user_id,
            email: user.email,
            type: 'email_resetpassword'
        });

        const resetLink = `${process.env.BACKEND_URL}/api/auth/resetpassword/${token}`;

        // Gửi email reset password
        await emailService.send(
            "resetpasswordEmail",
            user.email,
            { name: user.username, reset_link: resetLink },
            "Đặt lại mật khẩu cho tài khoản!"
        );

        logger.info("Auth/Quên mật khẩu: Email reset mật khẩu đã được gửi!", { userId: user.user_id, email: user.email, ip: req.ip });
        return successResponse(res, 200, "Vui lòng kiểm tra email để đặt lại mật khẩu!");
        
    } catch (error) {
        logger.error("Auth/Quên mật khẩu: Lỗi trong quá trình xử lý!", { error: error.message, stack: error.stack, ip: req.ip });
        return errorResponse(res, 500, "Lỗi máy chủ, vui lòng thử lại sau!");
    }
};



const resetPassword = async (req, res) => {
    try {
        const { token } = req.params;
        const { password } = req.body;

        if (!token) {
            logger.warn("Đặt lại mật khẩu: Không nhận được token từ request!", { ip: req.ip });
            return errorResponse(res, 400, "Token không tồn tại!");
        }

        if (!password || password.length < 8) {
            logger.warn("Đặt lại mật khẩu: Mật khẩu không hợp lệ (ít hơn 8 ký tự)!", { ip: req.ip });
            return errorResponse(res, 400, "Mật khẩu phải từ 8 ký tự trở lên!");
        }

        let decoded;
        try {
            decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

            if (decoded.type !== 'email_resetpassword') {
                logger.warn("Đặt lại mật khẩu: Loại token không đúng!", { ip: req.ip, tokenType: decoded.type });
                return errorResponse(res, 400, "Token không phù hợp cho đặt lại mật khẩu!");
            }
        } catch (error) {
            logger.warn("Đặt lại mật khẩu: Token không hợp lệ!", { error: error.message, ip: req.ip });
            if (error.name === 'TokenExpiredError') {
                return errorResponse(res, 400, "Token đã hết hạn!");
            }
            return errorResponse(res, 400, "Token không hợp lệ!");
        }

        const user = await User.findByPk(decoded.userId);
        if (!user) {
            logger.warn("Đặt lại mật khẩu: Người dùng không tồn tại!", { userId: decoded.userId, ip: req.ip });
            return errorResponse(res, 404, "Người dùng không tồn tại!");
        }

        const hashedPassword = await hashPassword(password);
        await user.update({ password_hash: hashedPassword });

        logger.info("Đặt lại mật khẩu: Thành công!", {
            userId: user.user_id,
            email: user.email,
            ip: req.ip
        });

        return successResponse(res, 200, "Đặt lại mật khẩu thành công!");
    } catch (error) {
        logger.error("Đặt lại mật khẩu: Lỗi máy chủ!", {
            error: error.message,
            stack: error.stack,
            ip: req.ip
        });
        return errorResponse(res, 500, "Lỗi máy chủ, vui lòng thử lại sau!");
    }
};


const loginGoogle = async (req, res) => {
  try {
    const { id_token } = req.body;

    if (!id_token) {
      logger.warn("Đăng nhập Google thất bại: id_token không tồn tại", { 
        ip: req.ip, 
        userAgent: req.headers['user-agent'] 
      });
      return errorResponse(res, 400, "Token không tồn tại!");
    }

    let ticket;
    try {
      ticket = await client.verifyIdToken({
        idToken: id_token,
        audience: process.env.GOOGLE_CLIENT_ID
      });
    } catch (error) {
      logger.warn("Đăng nhập Google thất bại: Xác thực token Google không thành công", { 
        error: error.message,
        ip: req.ip, 
        userAgent: req.headers['user-agent'] 
      });
      return errorResponse(res, 400, "Đăng nhập với Google thất bại!");
    }

    const payload = ticket.getPayload();
    const { email, name, picture, email_verified } = payload;

    if (!email_verified) {
      logger.warn("Đăng nhập Google thất bại: Email chưa được Google xác minh", { 
        email,
        ip: req.ip, 
        userAgent: req.headers['user-agent'] 
      });
      return errorResponse(res, 400, "Email chưa được Google xác minh!");
    }

    let user = await User.findOne({ where: { email } });

    if (!user) {
      user = await User.create({
        username: name,
        email,
        avatar: picture,
        verify: true,
        created_at: new Date(),
        updated_at: new Date()
      });
      logger.info("Đăng nhập Google: Tạo mới tài khoản người dùng thành công", {
        userId: user.user_id,
        email: user.email,
        ip: req.ip
      });
    }

    const token = generateToken({
      userId: user.user_id,
      email: user.email,
      role_id: user.role_id
    });

    const refreshToken = generateRefreshToken({ userId: user.user_id });

    await RefreshToken.create({
      token: refreshToken,
      user_id: user.user_id,
      userAgent: req.headers['user-agent'],
      ipAddress: req.ip,
      expireAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    });

    await user.update({ last_login_at: new Date() });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'Lax',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    logger.info("Đăng nhập Google thành công", {
      userId: user.user_id,
      email: user.email,
      ip: req.ip
    });

    return successResponse(res, 200, {
      user: {
        user_id: user.user_id,
        username: user.username,
        email: user.email,
        phone: user.phone,
        avatar: user.avatar,
        role_id: user.role_id,
        dob: user.dob
      },
      token
    });

  } catch (error) {
    logger.error("Lỗi máy chủ khi đăng nhập Google", {
      error: error.message,
      stack: error.stack,
      ip: req.ip,
      userAgent: req.headers['user-agent']
    });
    return errorResponse(res, 500, "Lỗi máy chủ, vui lòng thử lại sau!");
  }
};


const resendVerify = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            logger.warn("Auth/Gửi lại xác thực: Thiếu 'email' trong request body", { ip: req.ip });
            return errorResponse(res, 400, "Email là bắt buộc!");
        }

        const user = await User.findOne({ where: { email } });
        if (!user) {
            logger.warn("Auth/Gửi lại xác thực: Không tìm thấy tài khoản", { ip: req.ip, email });
            return errorResponse(res, 404, "Tài khoản không tồn tại!");
        }

        if (user.is_verified) {
            logger.warn("Auth/Gửi lại xác thực: Tài khoản đã được xác thực", { ip: req.ip, email, userId: user.user_id });
            return errorResponse(res, 400, "Tài khoản đã được xác thực!");
        }

        const token = generateToken({
            userId: user.user_id,
            email: user.email,
            type: 'email_verification'
        });

        const verificationLink = `${process.env.BACKEND_URL}/api/auth/verify/${token}`;

        try {
            await emailService.send(
                'verificationEmail',
                user.email,
                { name: user.username, verification_link: verificationLink },
                'Xác thực tài khoản!'
            );
            logger.info("Auth/Gửi lại xác thực: Email xác thực đã được gửi", { userId: user.user_id, email: user.email });
        } catch (err) {
            logger.error("Auth/Gửi lại xác thực: Lỗi khi gửi email", { error: err.message, userId: user.user_id, email: user.email });
            return errorResponse(res, 500, "Không thể gửi email xác thực. Vui lòng thử lại sau.");
        }

        return successResponse(res, 200, "Gửi lại email xác thực thành công! Vui lòng kiểm tra hộp thư của bạn.");

    } catch (error) {
        logger.error("Auth/Gửi lại xác thực: Lỗi hệ thống", {
            error: error.message,
            stack: error.stack,
            ip: req.ip
        });
        return errorResponse(res, 500, "Đã xảy ra lỗi, vui lòng thử lại sau.");
    }
};


const resendReset = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            logger.warn("Auth/Gửi lại reset mật khẩu: Email không được để trống!", { ip: req.ip });
            return errorResponse(res, 400, "Email là bắt buộc!");
        }

        const user = await User.findOne({ where: { email } });
        if (!user) {
            logger.warn("Auth/Gửi lại reset mật khẩu: Tài khoản không tồn tại!", { ip: req.ip });
            return errorResponse(res, 404, "Tài khoản không tồn tại!");
        }

        const token = generateToken({
            userId: user.user_id,
            email: user.email,
            type: "email_resetpassword"
        });

        const resetLink = `${process.env.BACKEND_URL}/api/auth/resetpassword/${token}`;

        await emailService.send(
            "resetpasswordEmail",
            user.email,
            { name: user.username, reset_link: resetLink },
            "Đặt lại mật khẩu cho tài khoản!"
        );

        logger.info("Auth/Gửi lại reset mật khẩu: Email đã được gửi thành công!", { userId: user.user_id, email: user.email });
        return successResponse(res, 200, "Vui lòng kiểm tra email để đặt lại mật khẩu!");

    } catch (error) {
        logger.error("Auth/Gửi lại reset mật khẩu: Lỗi khi gửi email!", { error: error.message, stack: error.stack, ip: req.ip });
        return errorResponse(res, 500, "Lỗi máy chủ, vui lòng thử lại sau.");
    }
};


const refreshToken = async (req, res) => {
  try {
    const token = req.cookies.refreshToken;

    if (!token) {
      logger.warn("Auth/Refresh token: Token không tồn tại!", { ip: req.ip });
      return errorResponse(res, 401, "Refresh token không tồn tại");
    }

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
    } catch (err) {
      logger.warn("Auth/Refresh token: Xác minh token không thành công!", {
        error: err.message,
        ip: req.ip
      });
      return errorResponse(res, 403, "Refresh token không hợp lệ hoặc đã hết hạn");
    }

    const refreshTokenRecord = await RefreshToken.findOne({
      where: { token, user_id: decoded.userId }
    });

    if (!refreshTokenRecord) {
      logger.warn("Auth/Refresh token: Token không tồn tại trong hệ thống!", { ip: req.ip });
      return errorResponse(res, 403, "Refresh token không hợp lệ");
    }

    if (refreshTokenRecord.expireAt < new Date()) {
      await RefreshToken.destroy({ where: { token } });
      logger.warn("Auth/Refresh token: Token đã hết hạn và bị xóa!", { ip: req.ip });
      return errorResponse(res, 403, "Refresh token đã hết hạn");
    }

    const user = await User.findByPk(decoded.userId);
    if (!user) {
      logger.warn("Auth/Refresh token: Người dùng không tồn tại!", { ip: req.ip });
      return errorResponse(res, 404, "Người dùng không tồn tại");
    }

    const newAccessToken = generateToken(
      {
        userId: user.user_id,
        email: user.email,
        role: user.role_id
      }
    );

    logger.info("Auth/Refresh token: Token đã được làm mới thành công!", {
      userId: user.user_id,
      ip: req.ip
    });

    return successResponse(res, 200, "Token đã được làm mới", {
      accessToken: newAccessToken
    });

  } catch (error) {
    logger.error("Auth/Refresh token: Lỗi khi làm mới token!", {
      error: error.message,
      stack: error.stack,
      ip: req.ip
    });
    return errorResponse(res, 500, "Lỗi máy chủ khi refresh token");
  }
};



const logout = async (req, res) => {
    try {
        const refreshToken = req.cookies.refreshToken;

        if(!refreshToken){
            return errorResponse(res,401, "Chưa đăng nhập!");
        };

        await  RefreshToken.destroy({where: {token: refreshToken}});

        res.clearCookie( "refreshToken", {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'Lax',
        });

        logger.info("Đăng Xuất: Thành công!", {
            ip: req.ip,
            userAgent: req.headers['user-agent']
        });

        return successResponse(res, 200, "Đăng xuất thành công!");
    } catch (error) {
        logger.error( "Lỗi trong quá trình đăng xuất!", {
            error: error.message,
            stack: error.stack,
            ip: req.ip
        });

        return errorResponse(res, 500, "Lỗi trong quá trình gửi mail xác thực, vui lòng thử lại sau");
    }
};

module.exports = {
    signup,
    signin,
    verify,
    forgotPassword,
    resetPassword,
    loginGoogle,
    logout,
    resendVerify,
    resendReset,
    refreshToken
};
