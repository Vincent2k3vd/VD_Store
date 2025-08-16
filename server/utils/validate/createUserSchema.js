const Joi = require('joi');

const createUserSchema = Joi.object({
  username: Joi.string().trim().min(3).max(50).required(),
  email: Joi.string().trim().email().max(120).required(),
  password: Joi.string().min(8).max(128).required(),
}); 

module.exports = createUserSchema;

