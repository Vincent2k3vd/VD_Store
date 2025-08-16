// routes/authRoutes.js

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

/**
 * @route   POST /api/auth/signup
 * @desc    Đăng ký tài khoản mới
 * @access  Public
 * @body    { username: string, email: string, password: string }
 */
router.post('/signup', authController.signup);

/**
 * @route   POST /api/auth/signin
 * @desc    Đăng nhập với email và password
 * @access  Public
 * @body    { email: string, password: string }
 */
router.post('/signin', authController.signin);

/**
 * @route   GET /api/auth/verify/:token
 * @desc    Xác thực email người dùng thông qua token
 * @access  Public
 * @params  { token: string }
 */
router.get('/verify/:token', authController.verify);

/**
 * @route   POST /api/auth/forgot
 * @desc    Gửi yêu cầu đặt lại mật khẩu
 * @access  Public
 * @body    { email: string }
 */
router.post('/forgot', authController.forgotPassword);

/**
 * @route   GET /api/auth/reset/:token
 * @desc    Xác thực token đặt lại mật khẩu và trả về form/reset link
 * @access  Public
 * @params  { token: string }
 */
router.get('/reset/:token', authController.resetPassword);

/**
 * @route   POST /api/auth/google
 * @desc    Đăng nhập hoặc đăng ký thông qua Google OAuth
 * @access  Public
 * @body    { tokenId: string }
 */
router.post('/google', authController.loginGoogle);

/**
 * @route   POST /api/auth/logout
 * @desc    Đăng xuất người dùng (xóa token)
 * @access  Private
 */
router.post('/logout', authController.logout);

/**
 * @route   POST /api/auth/resend-verify
 * @desc    Gửi lại email xác thực tài khoản
 * @access  Public
 * @body    { email: string }
 */
router.post('/resendverify', authController.resendVerify);

/**
 * @route   POST /api/auth/resend-reset
 * @desc    Gửi lại email đặt lại mật khẩu
 * @access  Public
 * @body    { email: string }
 */
router.post('/resendreset', authController.resendReset);

/**
 * @route   POST /api/auth/refresh-token
 * @desc    Cấp lại access token từ refresh token
 * @access  Public
 * @body    { refreshToken: string }
 */
router.post('/refreshtoken', authController.refreshToken);

module.exports = router;
