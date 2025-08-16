
const router = require('express').Router();
const verifyToken = require('../middlewares/verifyToken');
const verifyRole = require('../middlewares/verifyRole');
const userController = require('../controllers/userController');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/uploads/');
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);

    const uniqueName = `${req.user?.id || 'guest'}-${Date.now()}${ext}`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Chỉ chấp nhận file ảnh'));
    }
  }
});

/**
 * @route   POST /api/user
 * @desc    Tạo mới user
 * @access  Private (Admin)
 * @body    { email: string, password: string, username?: string, phone?: string }
 */
router.post('/', verifyToken, verifyRole([2,3]), userController.createUser);

/**
 * @route   GET /api/user/me
 * @desc    Lấy thông tin profile của user hiện tại
 * @access  Private
 * @header  Authorization: Bearer <access_token>
 */
router.get('/me', verifyToken, userController.getProfile);

/**
 * @route   GET /api/user
 * @desc    Lấy danh sách tất cả user (tìm kiếm + phân trang)
 * @access  Private (Admin)
 * @query   { page?: number, limit?: number, search?: string }
 * @header  Authorization: Bearer <access_token>
 */
router.get('/', verifyToken, verifyRole([2,3]), userController.getAllUsers);

/**
 * @route   PATCH /api/user/:id/role
 * @desc    Cập nhật role của user theo ID
 * @access  Private (Admin)
 * @param   {id} User ID
 * @body    { role_id: number }
 * @header  Authorization: Bearer <access_token>
 */
router.patch('/:id/role', verifyToken, verifyRole([2,3]), userController.updateUserRole);

/**
 * @route   DELETE /api/user/:id
 * @desc    Xóa user theo ID
 * @access  Private (Admin)
 * @param   {id} User ID
 * @header  Authorization: Bearer <access_token>
 */
router.delete('/:id', verifyToken, verifyRole([2,3]), userController.deleteUser);

/**
 * @route   PATCH /api/user/me
 * @desc    Cập nhật thông tin cho user hiện tại
 * @access  Private
 * @header  Authorization: Bearer <access_token>
 * @body    { username?: string, phone?: string, dob?: date }
 */
router.patch('/me', verifyToken, userController.updateProfile);

/**
 * @route   PATCH /api/user/me/avatar
 * @desc    Cập nhật ảnh đại diện cho user hiện tại
 * @access  Private
 * @header  Authorization: Bearer <access_token>
 * @formData { avatar: File }
 */
router.patch('/me/avatar', verifyToken, upload.single('avatar'), userController.updateAvatar);

module.exports = router;
