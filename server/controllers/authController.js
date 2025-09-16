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
        if (existEmail) {
            logger.warn("Auth/Signup: Email đã tồn tại", { ip: req.ip });
            return errorResponse(res, 400, "Email đã được sử dụng!");
        };
        
        if (existUsername) {
            logger.warn("Auth/Signup: Tên người dùng đã tồn tại", { ip: req.ip });
            return errorResponse(res, 400, "Tên đã được sử dụng!");
        };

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
        });

        const verificationLink = `${process.env.FRONTEND_URL}/auth/verifyemail/?token=${token}`;

        try {
            await emailService.send(
                'verificationEmail',
                newUser.email,
                { name: newUser.username, verification_link: verificationLink },
                'Xác thực tài khoản!'
            );
            logger.info("Auth/Verify: Email xác thực đã gửi!", { userId: newUser.user_id, email: newUser.email });
        } catch (err) {
            logger.error("Auth/Verify: Lỗi gửi email chào mừng!", { error: err.message, ip: req.ip });
            return errorResponse(res, 500, "Lỗi máy chủ, vui lòng thử lại sao!");
        }

        logger.info("Auth/Signup: Người dùng đăng ký thành công", { userId: newUser.user_id, email: newUser.email });
        return successResponse(res, 201, "Đăng ký thành công! Vui lòng kiểm tra email để xác thực.");
    } catch (error) {
        logger.error("Auth/Signup: Lỗi trong quá trình đăng ký", { error: error.message, stack: error.stack });
        return errorResponse(res, 500, "Lỗi máy chủ, vui lòng thử lại sau");
    }
};

const signin = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ where: { email } });
        if (!user) {
            logger.warn("Auth/Signup: Email không chính xác", { ip: req.ip });
            return errorResponse(res, 401, "Email hoặc mật khẩu không chính xác!");
        };

        const isPasswordValid = await bcrypt.compare(password, user.password_hash);
        if (!isPasswordValid) {
            logger.warn("Auth/Signin: Mật khẩu không chính xác", { ip: req.ip });
            return errorResponse(res, 401, "Email hoặc mật khẩu không chính xác!");
        };

        if (!user.verify) {
            logger.warn("Auth/Signin: Tài khoản chưa được xác thực", { ip: req.ip });
            return errorResponse(res, 403, "Vui lòng xác thực tài khoản!");
        }

        const token = generateToken({ userId: user.user_id, email: user.email, role_id: user.role_id });
        const refreshToken = generateRefreshToken({ userId: user.user_id });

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

        logger.info("Auth/Signup: Người dùng đăng nhập thành công", { userId: user.user_id });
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
            accessToken: token
        });
    } catch (error) {
        logger.error("Auth/Signin: Lỗi trong quá trình đăng nhập", { error: error.message, stack: error.stack });
        return errorResponse(res, 500, "Lỗi máy chủ, vui lòng thử lại sau!");
    }
};

const verify = async (req, res) => {
    try {
        const { token } = req.params;

        if (!token) {
            logger.warn("Auth/Verify: Thiếu địa chỉ token", { ip: req.ip });
            return errorResponse(res, 400, "Token không tồn tại!");
        };

        let decoded;
        try {
            decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

            if (decoded.type !== 'email_verification') {
                logger.warn("Auth/Verify: Token không đúng loại", { ip: req.ip });
                return errorResponse(res, 400, "Token không phù hợp cho xác thực!");
            };

        } catch (error) {
            logger.warn("Auth/Verify: Token không hợp lệ", { error: error.message, ip: req.ip });
            return errorResponse(res, 400, error.name === 'TokenExpiredError' ? "Token đã hết hạn!" : "Token không hợp lệ!");
        }

        const user = await User.findByPk(decoded.userId);

        if (!user) {
            logger.warn("Auth/Verify: Người dùng không tồn tại", { userId: decoded.userId, ip: req.ip });
            return errorResponse(res, 404, "Người dùng không tồn tại!");
        };

        if (user.verify) {
            logger.info("Auth/Verify: Người dùng đã xác thực trước đó", { userId: user.user_id, email: user.email });
            return successResponse(res, 200, "Tài khoản đã được xác thực trước đó!");
        };

        await User.update(
            { verify: true, updated_at: new Date() },
            { where: { user_id: user.user_id } }
        );

        const loginLink = `${process.env.FRONTEND_URL}/auth/signin`;

        try {
            await emailService.send(
                'welcomeEmail',
                user.email,
                { name: user.username, login_link: loginLink },
                'Chào mừng bạn đến với VD_Store!'
            );
            logger.info("Auth/Verify: Email chào mừng đã gửi!", { userId: user.user_id, email: user.email });
        } catch (err) {
            logger.error("Auth/Verify: Lỗi gửi email chào mừng!", { error: err.message, ip: req.ip });
            return errorResponse(res, 500, "Lỗi máy chủ, vui lòng thử lại sao!");
        }

        logger.info("Auth/Verify: Thành công", { userId: user.user_id, email: user.email, ip: req.ip });
        return successResponse(res, 200, "Xác thực tài khoản thành công!");
    } catch (error) {
        logger.error("Auth/Verify: Lỗi trong quá trình xác thực", { error: error.message, stack: error.stack, ip: req.ip });
        return errorResponse(res, 500, "Lỗi máy chủ, vui lòng thử lại sau!");
    }
};


const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        const user = await User.findOne({ where: { email } });
        if (!user) {
            logger.warn("Auth/ForgotPassword: Người dùng không tồn tại", { email, ip: req.ip });
            return errorResponse(res, 404, "Người dùng không tồn tại!");
        };

        const token = generateToken({
            userId: user.user_id,
            email: user.email,
            type: 'email_resetpassword'
        });

        const hashedToken = await hashPassword(token)

        await User.update(
            { token_hash: hashedToken },
            { where: { user_id: user.user_id } }
        );


        const resetLink = `${process.env.FRONTEND_URL}/auth/resetpassword/?token=${token}`;

        try {
            await emailService.send(
                "resetpasswordEmail",
                user.email,
                { name: user.username, reset_link: resetLink },
                "Đặt lại mật khẩu cho tài khoản!"
            );
            logger.info("Auth/ForgotPassword: Email đặt lại mật khẩu đã gửi!", { userId: user.user_id, email: user.email });
        } catch (err) {
            logger.error("Auth/ForgotPassword: Lỗi gửi email đặt lại mật khẩu!", { error: err.message, ip: req.ip });
            return errorResponse(res, 500, "Lỗi máy chủ, vui lòng thử lại sao!");
        };

        logger.info("Auth/ForgotPassword: Email reset mật khẩu đã được gửi", { userId: user.user_id, email: user.email, ip: req.ip });
        return successResponse(res, 200, "Vui lòng kiểm tra email để đặt lại mật khẩu!");
        
    } catch (error) {
        logger.error("Auth/ForgotPassword: Lỗi trong quá trình xử lý!", { error: error.message, stack: error.stack, ip: req.ip });
        return errorResponse(res, 500, "Lỗi máy chủ, vui lòng thử lại sau!");
    }
};

const resetPassword = async (req, res) => {
    try {
        console.log(req.body);
        const { token } = req.params;
        const { password } = req.body;

        if (!token) {
            logger.warn("Auth/ResetPassword: Thiếu địa chỉ token", { ip: req.ip });
            return errorResponse(res, 400, "Token không tồn tại!");
        };

        let decoded;
        try {

            decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

            if (decoded.type !== 'email_resetpassword') {
                logger.warn("Auth/ResetPassword: Loại token không đúng!", { ip: req.ip, tokenType: decoded.type });
                return errorResponse(res, 400, "Token không phù hợp cho đặt lại mật khẩu!");
            };

        } catch (error) {

            logger.warn("Auth/ResetPassword: Token không hợp lệ!", { error: error.message, ip: req.ip });

            return errorResponse(res, 400, error.name === 'TokenExpiredError' ? "Token đã hết hạn!" : "Token không hợp lệ!");
        };

        const user = await User.findByPk(decoded.userId);
        if (!user) {
            logger.warn("Auth/ResetPassword: Người dùng không tồn tại!", { userId: decoded.userId, ip: req.ip });
            return errorResponse(res, 404, "Người dùng không tồn tại!");
        };

        if (!user.token_hash) {
            logger.warn("Auth/ResetPassword: Người dùng cố đổi lại mật khẩu!", { 
                userId: decoded.userId, 
                ip: req.ip 
            });
            return errorResponse(res, 400, "Bạn đã thay đổi mật khẩu trước đó!");
        }

        const existToken = await bcrypt.compare(token, user.token_hash);
        if(!existToken){
            logger.warn("Auth/ResetPassword: Token không đúng!", { ip: req.ip, tokenType: decoded.type });
            return errorResponse(res, 400, "Token không đúng cho đặt lại mật khẩu!");
        };

        const hashedPassword = await hashPassword(password);
        await user.update({ password_hash: hashedPassword, token_hash: null });

        logger.info("Auth/ResetPassword: Thành công!", {
            userId: user.user_id,
            email: user.email,
            ip: req.ip
        });

        return successResponse(res, 200, "Đặt lại mật khẩu thành công!");
    } catch (error) {
        logger.error("Auth/ResetPassword: Lỗi máy chủ!", {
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
      accessToken: token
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
    const { token } = req.params;

    if (!token) {
      logger.warn("Auth/resendVerify: Thiếu token trong params", { ip: req.ip });
      return errorResponse(res, 400, "Token là bắt buộc!");
    }

    let decoded;
    try {
      // TH1: Token còn hạn
      decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
      return successResponse(res, 200, "Token vẫn còn hiệu lực, vui lòng kiểm tra email cũ.");
    } catch (err) {
      if (err.name === "TokenExpiredError") {
        decoded = jwt.decode(token);

        if (!decoded?.email) {
          return errorResponse(res, 400, "Token không hợp lệ!");
        }

        const user = await User.findOne({ where: { email: decoded.email } });
        if (!user) {
          return errorResponse(res, 404, "Không tìm thấy tài khoản!");
        }

        const newToken = generateToken({
          userId: user.user_id,
          email: user.email,
          type: "email_verification",
        });

        const verificationLink = `${process.env.FRONTEND_URL}/auth/verifyemail/?token=${newToken}`;

        try {
          await emailService.send(
            "verificationEmail",
            user.email,
            { name: user.username, verification_link: verificationLink },
            "Xác thực tài khoản!"
          );
          logger.info("Auth/resendVerify: Đã gửi lại email xác thực", {
            userId: user.user_id,
            email: user.email,
          });

          return successResponse(res, 200, "Token hết hạn, đã gửi lại email xác thực mới!");
        } catch (mailErr) {
          logger.error("Auth/resendVerify: Lỗi khi gửi email", {
            error: mailErr.message,
            userId: user.user_id,
            email: user.email,
          });
          return errorResponse(res, 500, "Lỗi khi gửi email, vui lòng thử lại.");
        }
      }

      return errorResponse(res, 400, "Token không hợp lệ!");
    }
  } catch (error) {
    logger.error("Auth/resendVerify: Lỗi hệ thống", {
      error: error.message,
      stack: error.stack,
      ip: req.ip,
    });
    return errorResponse(res, 500, "Đã xảy ra lỗi, vui lòng thử lại sau.");
  }
};



const resendReset = async (req, res) => {
  try {
    const { token } = req.params;

    if (!token) {
      logger.warn("Auth/resendResetPassword: Thiếu token trong params", { ip: req.ip });
      return errorResponse(res, 400, "Token là bắt buộc!");
    }

    let decoded;

    try {

      decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
      return successResponse(res, 200, "Token vẫn còn hiệu lực, vui lòng kiểm tra email cũ.");
    } catch (err) {
      if (err.name === "TokenExpiredError") {

        decoded = jwt.decode(token);

        if (!decoded?.email) {
          return errorResponse(res, 400, "Token không hợp lệ!");
        }

        const user = await User.findOne({ where: { email: decoded.email } });
        if (!user) {
          logger.warn("Auth/resendResetPassword: Không tìm thấy tài khoản", {
            ip: req.ip,
            email: decoded.email,
          });
          return errorResponse(res, 404, "Tài khoản không tồn tại!");
        }

        const newToken = generateToken({
          userId: user.user_id,
          email: user.email,
          type: "email_resetpassword",
        });

        const hashedToken = await hashPassword(newToken);
        await User.update({ token_hash: hashedToken }, { where: { user_id: user.user_id } });

        const resetLink = `${process.env.FRONTEND_URL}/auth/resetpassword/?token=${newToken}`;

        try {
          await emailService.send(
            "resetpasswordEmail",
            user.email,
            { name: user.username, reset_link: resetLink },
            "Đặt lại mật khẩu cho tài khoản!"
          );
          logger.info("Auth/resendResetPassword: Đã gửi lại email reset password", {
            userId: user.user_id,
            email: user.email,
          });

          return successResponse(res, 200, "Token hết hạn, email đặt lại mật khẩu mới đã được gửi!");
        } catch (mailErr) {
          logger.error("Auth/resendResetPassword: Lỗi khi gửi email", {
            error: mailErr.message,
            userId: user.user_id,
            email: user.email,
          });
          return errorResponse(res, 500, "Lỗi khi gửi email, vui lòng thử lại sau.");
        }
      }

      return errorResponse(res, 400, "Token không hợp lệ!");
    }
  } catch (error) {
    logger.error("Auth/resendResetPassword: Lỗi hệ thống", {
      error: error.message,
      stack: error.stack,
      ip: req.ip,
    });
    return errorResponse(res, 500, "Đã xảy ra lỗi, vui lòng thử lại sau.");
  }
};



const refreshToken = async (req, res) => {
  try {
    const token = req.cookies.refreshToken;

    if (!token) {
      logger.warn("Auth/RefreshToken: Thiếu địa chỉ token", { ip: req.ip });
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
      logger.warn("Auth/RefreshToken: Token không tồn tại trong hệ thống!", { ip: req.ip });
      return errorResponse(res, 403, "Refresh token không hợp lệ");
    }

    if (refreshTokenRecord.expireAt < new Date()) {
      await RefreshToken.destroy({ where: { token } });

      logger.warn("Auth/RefreshToken: Token đã hết hạn và bị xóa!", { ip: req.ip });
      return errorResponse(res, 403, "Refresh token đã hết hạn");
    }

    const user = await User.findByPk(decoded.userId);
    if (!user) {
      logger.warn("Auth/RefreshToken: Người dùng không tồn tại!", { ip: req.ip });
      return errorResponse(res, 404, "Người dùng không tồn tại");
    }

    const newAccessToken = generateToken(
      {
        userId: user.user_id,
        email: user.email,
        role: user.role_id
      }
    );

    logger.info("Auth/RefreshToken: Token đã được làm mới thành công!", {
      userId: user.user_id,
      ip: req.ip
    });

    return successResponse(res, 200, "Token đã được làm mới", {
      accessToken: newAccessToken
    });

  } catch (error) {
    logger.error("Auth/RefreshToken: Lỗi khi làm mới token!", {
      error: error.message,
      stack: error.stack,
      ip: req.ip
    });
    return errorResponse(res, 500, "Lỗi máy chủ, vui lòng thử lại sau.");
  }
};


const logout = async (req, res) => {
    try {
        const refreshToken = req.cookies.refreshToken;

        if(!refreshToken){
           logger.warn("Auth/Logout: Thiếu địa chỉ token", { ip: req.ip });
            return errorResponse(res, 401, "Refresh token không tồn tại");
        };

        await  RefreshToken.destroy({where: {token: refreshToken}});

        res.clearCookie( "refreshToken", {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'Lax',
        });

        logger.info("Auth/Logout: Thành công", {
            ip: req.ip,
            userAgent: req.headers['user-agent']
        });

        return successResponse(res, 200, "Đăng xuất thành công!");
    } catch (error) {
        logger.error( "Auth/Logout: Lỗi trong quá trình đăng xuất", {
            error: error.message,
            stack: error.stack,
            ip: req.ip
        });

        return errorResponse(res, 500, "Lỗi máy chủ, vui lòng thử lại sau.");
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
