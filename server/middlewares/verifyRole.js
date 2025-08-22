const jwt = require("jsonwebtoken");
const logger = require('../utils/logger');
const {errorResponse} = require('../utils/response');

const verifyRole = (roles) => {
    return (req, res, next) => {
        if(!req.user){
            return errorResponse(res, 401, "Chưa xác thực!")
        };

        if(!roles.includes(req.user.role_id)){
            logger.warn('Unauthorized access attempt', { 
                userId: req.user.id, 
                userRole: req.user.role,
                requiredRoles: roles,
                ip: req.ip 
            });

            return errorResponse(res, 403, "Không có quyền truy cập");
        }

        if(process.env.NODE_ENV === 'dev'){
            console.log("Người dùng xác thực role:", req.user);
        };
        next();
    }
};

module.exports = verifyRole;