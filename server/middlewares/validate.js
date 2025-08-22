const Joi = require('joi');
const { errorResponse } = require('../utils/response');

/**
 * validate(schema, { multipleErrors = false })
 * multipleErrors = true  => trả về tất cả lỗi
 * multipleErrors = false => trả về 1 lỗi đầu tiên
 */
const validate = (schema, { multipleErrors = false } = {}) => {
  return (req, res, next) => {
    const options = {
      abortEarly: !multipleErrors, 
      allowUnknown: false,
      stripUnknown: true
    };

    const { error, value } = schema.validate(req.body, options);

    if (error) {
      const details = error.details.map((err) => ({
        field: err.path.join('.'),
        message: err.message
      }));

      return errorResponse(res, 400, "Dữ liệu không hợp lệ", {
        details: multipleErrors ? details : details[0]
      });
    }

    req.body = value;
    next();
  };
};

module.exports = validate;
