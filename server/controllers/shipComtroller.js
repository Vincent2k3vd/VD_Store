const { Shipping } = require('../models');
const { successResponse, errorResponse } = require('../utils/response');
const logger = require('../utils/logger');
const { Op } = require('sequelize');

// Tạo shipping mới
const createShipping = async (req, res) => {
    try {
        const { name, description, price, estimated_days, status = 'active' } = req.body;

        if (!name || !price || !estimated_days) {
            logger.warn("Shipping/Create thiếu dữ liệu", { ip: req.ip, body: req.body });
            return errorResponse(res, 400, "Thiếu dữ liệu bắt buộc (name, price, estimated_days)!");
        }

        // Check trùng tên
        const existing = await Shipping.findOne({ where: { name } });
        if (existing) {
            return errorResponse(res, 400, "Tên phương thức vận chuyển đã tồn tại!");
        }

        const newShipping = await Shipping.create({
            name,
            description,
            price,
            estimated_days,
            status
        });

        logger.info("Shipping/Create thành công", { ip: req.ip, shipping_id: newShipping.shipping_id });

        return successResponse(res, 201, "Tạo phương thức vận chuyển thành công!", newShipping.toJSON());
    } catch (error) {
        logger.error("Shipping/Create thất bại", { ip: req.ip, error: error.message, stack: error.stack });
        return errorResponse(res, 500, "Có lỗi xảy ra khi tạo phương thức vận chuyển!");
    }
};

// Lấy tất cả shipping
const getAllShippings = async (req, res) => {
    try {
        const { count, rows } = await Shipping.findAndCountAll();

        logger.info("Shipping/GetAll thành công", { ip: req.ip, total: count });

        return successResponse(res, 200, "Lấy danh sách phương thức vận chuyển thành công", {
            total: count,
            rows
        });
    } catch (error) {
        logger.error("Shipping/GetAll thất bại", { ip: req.ip, error: error.message, stack: error.stack });
        return errorResponse(res, 500, "Có lỗi xảy ra khi lấy danh sách phương thức vận chuyển!");
    }
};

// Cập nhật shipping
const updateShipping = async (req, res) => {
    try {
        const { shippingId } = req.params;
        const { name, description, price, estimated_days, status } = req.body;

        if (!shippingId) {
            return errorResponse(res, 400, "Thiếu shippingId!");
        }

        // Check shipping tồn tại
        const shipping = await Shipping.findByPk(shippingId);
        if (!shipping) {
            return errorResponse(res, 404, "Phương thức vận chuyển không tồn tại!");
        }

        // Check trùng tên khi update
        if (name) {
            const existing = await Shipping.findOne({
                where: {
                    name,
                    shipping_id: { [Op.ne]: shippingId }
                }
            });
            if (existing) {
                return errorResponse(res, 400, "Tên phương thức vận chuyển đã tồn tại!");
            }
        }

        await Shipping.update(
            { name, description, price, estimated_days, status },
            { where: { shipping_id: shippingId } }
        );

        logger.info("Shipping/Update thành công", { ip: req.ip, shippingId });

        return successResponse(res, 200, "Cập nhật phương thức vận chuyển thành công!");
    } catch (error) {
        logger.error("Shipping/Update thất bại", { ip: req.ip, error: error.message, stack: error.stack });
        return errorResponse(res, 500, "Có lỗi xảy ra khi cập nhật phương thức vận chuyển!");
    }
};

// Xóa shipping
const deleteShipping = async (req, res) => {
    try {
        const { shippingId } = req.params;

        if (!shippingId) {
            return errorResponse(res, 400, "Thiếu shippingId!");
        }

        const shipping = await Shipping.findByPk(shippingId);
        if (!shipping) {
            return errorResponse(res, 404, "Phương thức vận chuyển không tồn tại!");
        }

        // Soft delete (set status = inactive) thay vì xóa cứng
        await Shipping.update(
            { status: 'inactive' },
            { where: { shipping_id: shippingId } }
        );

        logger.info("Shipping/Delete thành công (set inactive)", { ip: req.ip, shippingId });

        return successResponse(res, 200, "Xóa phương thức vận chuyển thành công (đã set inactive)!");
    } catch (error) {
        logger.error("Shipping/Delete thất bại", { ip: req.ip, error: error.message, stack: error.stack });
        return errorResponse(res, 500, "Có lỗi xảy ra khi xóa phương thức vận chuyển!");
    }
};

module.exports = {
    createShipping,
    getAllShippings,
    updateShipping,
    deleteShipping
};
