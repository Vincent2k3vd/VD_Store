const Joi = require('joi');

const username = Joi.string().min(2).max(255).required();

const email = Joi.string().email().max(255).required();

const password = Joi.string()
  .min(8)
  .max(64)
  .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).*$/)
  .required()
  .messages({
    'string.empty': 'Mật khẩu không được để trống',
    'string.min': 'Mật khẩu phải có ít nhất {#limit} ký tự',
    'string.max': 'Mật khẩu không được vượt quá {#limit} ký tự',
    'string.pattern.base': 'Mật khẩu phải có ít nhất 1 chữ hoa, 1 chữ thường và 1 số',
    'any.required': 'Mật khẩu là bắt buộc'
  });

const signupSchema = Joi.object(
    {
        username,
        email,
        password
    }
);

const signinSchema = Joi.object({
    email,
    password: Joi.string().required()
});


const forgotPasswordSchema = Joi.object({
    email
});

const resetPasswordSchema = Joi.object({
    password
});

const resendVerifySchema = Joi.object({
  email,
});

const resendResetSchema = Joi.object({
  email,
});

const googleLoginSchema = Joi.object({
  id_token: Joi.string().required(),
});

module.exports = {
  signupSchema,
  signinSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  resendVerifySchema,
  resendResetSchema,
  googleLoginSchema,
};