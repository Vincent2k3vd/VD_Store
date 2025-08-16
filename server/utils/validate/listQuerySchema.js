const Joi = require('joi');

const listQuerySchema = Joi.object({
  search: Joi.string().trim().allow('', null).default(''),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  role_id: Joi.number().integer().optional(),
  verify: Joi.number().valid(0, 1).optional(),
  sortBy: Joi.string().valid('created_at', 'username', 'email', 'last_login_at').default('created_at'),
  sortOrder: Joi.string().valid('ASC', 'DESC', 'asc', 'desc').default('DESC'),
});

module.exports = listQuerySchema;