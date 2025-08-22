const { User, Role } = require('../models');
const dotenv = require('dotenv');
dotenv.config();
const { Op } = require('sequelize');
const Joi = require('joi');
const { successResponse, errorResponse } = require('../utils/response');
const hashPassword = require('../utils/hashPassword');
const logger = require('../utils/logger');

const createUserSchema = require('../utils/validations/createUserSchema');
const listQuerySchema = require('../utils/validations/listQuerySchema');

const updateRoleSchema = Joi.object({
  role_id: Joi.number().integer().required(),
});

const pickUserPublicAttrs = [
  'user_id',
  'username',
  'email',
  'role_id',
  'phone',
  'dob',
  'last_login_at',
  'avatar',
  'created_at',
  'updated_at',
];

const normalizeUserId = (req) => req.user?.id ?? req.user?.userId;


/**
 * POST /users
 * Admin tạo user thủ công
 */
const createUser = async (req, res) => {
  try {
    const { value, error } = createUserSchema.validate(req.body, { abortEarly: false });
    if (error) {
      logger.warn('Validate tạo user thất bại', { details: error.details });
      return errorResponse(res, 400, error.details[0].message);
    }

    const { username, email, password } = value;

    // Kiểm tra trùng
    const [existEmail, existUsername] = await Promise.all([
      User.findOne({ where: { email } }),
      User.findOne({ where: { username } }),
    ]);
    if (existEmail) {
      logger.warn('Email đã tồn tại khi tạo user', { email });
      return errorResponse(res, 400, 'Email đã được sử dụng!');
    }
    if (existUsername) {
      logger.warn('Username đã tồn tại khi tạo user', { username });
      return errorResponse(res, 400, 'Tên đã được sử dụng!');
    }

    // Hash password & tạo user
    const hashedPassword = await hashPassword(password);
    const newUser = await User.create({
      username,
      email,
      password_hash: hashedPassword,
      verify: true,
      created_at: new Date(),
      updated_at: new Date()
    });

    logger.info('Tạo user thành công', {
      byUserId: normalizeUserId(req),
      createdUserId: newUser.user_id,
      email,
    });

    return successResponse(res, 201, 'Tạo người dùng thành công!', {
      user: {
        user_id: newUser.user_id,
        username: newUser.username,
        email: newUser.email,
      },
    });
  } catch (error) {
    logger.error('Lỗi tạo người dùng', { error: error.message, stack: error.stack });
    return errorResponse(res, 500, 'Không thể tạo người dùng');
  }
};

/**
 * GET /users/me
 * Lấy profile của chính user (từ JWT)
 */
const getProfile = async (req, res) => {
  try {
    const userId = normalizeUserId(req);
    if (!userId) {
      logger.warn('Yêu cầu profile nhưng chưa xác thực', { ip: req.ip });
      return errorResponse(res, 401, 'Chưa xác thực');
    }

    const user = await User.findByPk(userId, {
      attributes: pickUserPublicAttrs,
    });

    if (!user) {
      logger.warn('Người dùng không tồn tại khi lấy profile', { userId });
      return errorResponse(res, 404, 'Người dùng không tồn tại');
    }

    logger.info('Lấy profile thành công', { userId });
    return successResponse(res, 200, 'Lấy thông tin profile thành công', { user });
  } catch (error) {
    logger.error('Lỗi lấy thông tin profile', {
      error: error.message,
      stack: error.stack,
      userId: normalizeUserId(req),
      ip: req.ip,
    });
    return errorResponse(res, 500, 'Máy chủ đang bận, vui lòng thử lại sau');
  }
};

/**
 * GET /users
 * Tìm kiếm + phân trang + lọc + sắp xếp
 */
const getAllUsers = async (req, res) => {
  try {
    const { value, error } = listQuerySchema.validate(req.query);
    if (error) {
      logger.warn('Validate query list users thất bại', { details: error.details });
      return errorResponse(res, 400, error.details[0].message);
    }

    const { search, page, limit, role_id, verify, sortBy, sortOrder } = value;
    const offset = (page - 1) * limit;

    const where = {};
    if (search) {
      where[Op.or] = [
        { username: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
        { phone: { [Op.like]: `%${search}%` } },
      ];
    }
    if (role_id !== undefined) where.role_id = role_id;
    if (verify !== undefined) where.verify = verify;

    const { rows: users, count: totalItems } = await User.findAndCountAll({
      where,
      limit,
      offset,
      order: [[sortBy, sortOrder.toUpperCase()]],
      attributes: { exclude: ['password_hash'] },
      include: [
        { model: Role, 
          as: 'role',
          attributes: ['role_id', 'role_name'] }
      ],
    });

    const totalPages = Math.ceil(totalItems / limit);

    logger.info('Lấy danh sách người dùng thành công', {
      byUserId: normalizeUserId(req),
      page,
      limit,
      search,
      totalItems,
    });

    return successResponse(res, 200, 'Lấy danh sách người dùng thành công!', {
      users,
      pagination: { page, limit, totalPages, totalItems },
      filters: { search, role_id, verify },
      sort: { sortBy, sortOrder: sortOrder.toUpperCase() },
    });
  } catch (error) {
    logger.error('Lỗi khi lấy danh sách người dùng', { error: error.message, stack: error.stack });
    return errorResponse(res, 500, 'Lỗi máy chủ, vui lòng thử lại sau!');
  }
};

/**
 * PATCH /users/:id/role
 * Cập nhật role của user
 */
const updateUserRole = async (req, res) => {
  try {
    const userId = req.params.id;
    const { value, error } = updateRoleSchema.validate(req.body);
    if (error) {
      logger.warn('Validate update role thất bại', { details: error.details });
      return errorResponse(res, 400, error.details[0].message);
    }

    const { role_id } = value;

    const user = await User.findByPk(userId);
    if (!user) {
      logger.warn('Người dùng không tồn tại khi cập nhật role', { userId });
      return errorResponse(res, 404, 'Người dùng không tồn tại');
    }

    const role = await Role.findByPk(role_id);
    if (!role) {
      logger.warn('Role không hợp lệ khi cập nhật role', { role_id });
      return errorResponse(res, 400, 'Role không hợp lệ');
    }

    const [affected] = await User.update(
      { role_id, updated_at: new Date() },
      { where: { user_id: userId } }
    );

    if (!affected) {
      logger.error('Không thể cập nhật role', { userId, role_id });
      return errorResponse(res, 500, 'Không thể cập nhật vai trò');
    }

    logger.info('Cập nhật vai trò người dùng thành công', {
      byUserId: normalizeUserId(req),
      targetUserId: userId,
      newRoleId: role_id,
    });

    return successResponse(res, 200, 'Cập nhật vai trò người dùng thành công');
  } catch (error) {
    logger.error('Lỗi cập nhật vai trò', { error: error.message, stack: error.stack });
    return errorResponse(res, 500, 'Không thể cập nhật vai trò người dùng');
  }
};

/**
 * DELETE /users/:id
 * Xoá user
 */
const deleteUser = async (req, res) => {
  try {
    const id = req.params.id;

    const user = await User.findByPk(id);
    if (!user) {
      logger.warn('Xóa user thất bại: không tồn tại', { id });
      return errorResponse(res, 404, 'Người dùng không tồn tại');
    }

    await user.destroy();

    logger.info('Xóa người dùng thành công', { byUserId: normalizeUserId(req), deletedUserId: id });
    return successResponse(res, 200, 'Xóa người dùng thành công');
  } catch (error) {
    logger.error('Lỗi xóa người dùng', { error: error.message, stack: error.stack });
    return errorResponse(res, 500, 'Không thể xóa người dùng');
  }
};

/**
 * PATCH /users/me
 * Cập nhật profile
 */
const updateProfile = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { username, phone, dob } = req.body;

    const user = await User.findByPk(userId);
    if (!user) {
      logger.warn('Cập nhật profile thất bại: user không tồn tại', { userId });
      return errorResponse(res, 404, 'Người dùng không tồn tại');
    }

    await user.update({
      username: username,
      phone: phone,
      dob: dob,
      updated_at: new Date()
    });

    logger.info('Cập nhật hồ sơ thành công', { userId });
    return successResponse(res, 200, 'Cập nhật hồ sơ thành công', { 
      user: {
        user_id: user.user_id,
        username: user.username,
        email: user.email,
        phone: user.phone,
        avatar: user.avatar,
        dob: user.dob,
        role_id: user.role_id
      }
     });
  } catch (error) {
    logger.error('Lỗi cập nhật hồ sơ', { error: error.message, stack: error.stack });
    return errorResponse(res, 500, 'Không thể cập nhật hồ sơ');
  }
}

/**
 * PATCH /users/me/avatar
 * Cập nhật avatar
 */
const updateAvatar = async (req, res) => {
  try {
    const userId = normalizeUserId(req);
    if (!userId) {
      logger.warn('Cập nhật avatar thất bại: chưa xác thực', { ip: req.ip });
      return errorResponse(res, 401, 'Chưa xác thực');
    }

    if (!req.file) {
      logger.warn('Cập nhật avatar thất bại: chưa upload ảnh', { userId });
      return errorResponse(res, 400, 'Chưa upload ảnh');
    }

    // Validate mimetype
    if (!req.file.mimetype.startsWith('image/')) {
      logger.warn('File upload không phải ảnh', { mimetype: req.file.mimetype });
      return errorResponse(res, 400, 'File tải lên không phải là ảnh');
    }

    // Đảm bảo URL hợp lệ (full URL)
    const baseUrl = process.env.BACKEND_URL || `${req.protocol}://${req.get('host')}`;
    const avatarPath = `${baseUrl}/uploads/${req.file.filename}`;

    await User.update(
      { avatar: avatarPath },
      { where: { user_id: userId } }
    );

    logger.info('Cập nhật avatar thành công', { userId, avatar: avatarPath });
    return successResponse(res, 200, 'Cập nhật avatar thành công', { avatar: avatarPath });
  } catch (error) {
    logger.error('Lỗi cập nhật avatar', { error: error.message, stack: error.stack });
    return errorResponse(res, 500, 'Không thể cập nhật avatar');
  }
};


module.exports = {
  createUser,
  getProfile,
  getAllUsers,
  updateUserRole,
  deleteUser,
  updateProfile,
  updateAvatar
};
