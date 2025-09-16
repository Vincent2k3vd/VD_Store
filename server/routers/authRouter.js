// routes/authRoutes.js

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const validate = require('../middlewares/validate');
const { 
    signupSchema,
    signinSchema, 
    forgotPasswordSchema, 
    resetPasswordSchema, 
    googleLoginSchema,
    resendVerifySchema, 
    resendResetSchema  
} = require('../utils/validations/authValidation');

/**
 * @route   POST /api/auth/signup
 * @desc    Đăng ký tài khoản mới
 * @access  Public
 * @body    { username: string, email: string, password: string }
 */
router.post('/signup',validate(signupSchema), authController.signup);

/**
 * @route   POST /api/auth/signin
 * @desc    Đăng nhập với email và password
 * @access  Public
 * @body    { email: string, password: string }
 */
router.post('/signin',validate(signinSchema), authController.signin);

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
router.post('/forgot', validate(forgotPasswordSchema), authController.forgotPassword);

/**
 * @route   GET /api/auth/reset/:token
 * @desc    Xác thực token đặt lại mật khẩu và trả về form/reset link
 * @access  Public
 * @params  { token: string }
 * @body    {passwrd: string}
 */
router.post('/reset/:token',validate(resetPasswordSchema), authController.resetPassword);

/**
 * @route   POST /api/auth/google
 * @desc    Đăng nhập hoặc đăng ký thông qua Google OAuth
 * @access  Public
 * @body    { tokenId: string }
 */
router.post('/google', validate(googleLoginSchema), authController.loginGoogle);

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
 * @params    { token: string }
 */
router.post('/resendverify/:token', validate(resendVerifySchema), authController.resendVerify);

/**
 * @route   POST /api/auth/resend-reset
 * @desc    Gửi lại email đặt lại mật khẩu
 * @access  Public
 * @params    { token: string }
 */
router.post('/resendreset/:token', validate(resendResetSchema), authController.resendReset);

/**
 * @route   POST /api/auth/refresh-token
 * @desc    Cấp lại access token từ refresh token
 * @access  Public
 * @body    { refreshToken: string }
 */
router.post('/refreshtoken', authController.refreshToken);

module.exports = router;
