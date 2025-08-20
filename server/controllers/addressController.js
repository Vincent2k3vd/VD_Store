const { Address } = require('../models');
const { successResponse, errorResponse } = require('../utils/response');
const logger = require('../utils/logger');


const createAddress = async (req, res) => {
    try {
        const { user_id, full_name, phone_number, street, ward, district, province, postal_code, is_default = false } = req.body;

        if (is_default) {
            await Address.update({ is_default: false }, { where: { user_id } });
        }

        const newAddress = await Address.create({
            user_id,
            full_name,
            phone_number,
            street,
            ward,
            district,
            province,
            postal_code,
            is_default
        });

        logger.info("Address/Create thành công", {
            ip: req.ip,
            address_id: newAddress.address_id
        });

        return successResponse(res, 201, "Tạo địa chỉ thành công!", newAddress.toJSON());
    } catch (error) {
        logger.error("Address/Create thất bại", {
            ip: req.ip,
            error: error.message,
            stack: error.stack
        });

        return errorResponse(res, 500, "Có lỗi xảy ra khi tạo địa chỉ!");
    }
};

// Lấy tất cả địa chỉ, có thể filter theo user_id
const getAddress = async (req, res) => {
    try {
        const { user_id } = req.query;
        const where = {};
        if (user_id) where.user_id = user_id;

        const { count, rows } = await Address.findAndCountAll({ where });

        logger.info("Address/GetAll thành công", {
            ip: req.ip,
            total: count
        });

        return successResponse(res, 200, "Lấy địa chỉ thành công", { total: count, data: rows });
    } catch (error) {
        logger.error("Address/GetAll thất bại", {
            ip: req.ip,
            error: error.message,
            stack: error.stack
        });

        return errorResponse(res, 500, "Có lỗi xảy ra khi lấy danh sách địa chỉ!");
    }
};

// Lấy địa chỉ theo id
const getAddressById = async (req, res) => {
    try {
        const { addressId } = req.params;
        const address = await Address.findOne({ where: { address_id: addressId } });

        if (!address) {
            return errorResponse(res, 404, "Địa chỉ không tồn tại!");
        }

        logger.info("Address/GetById thành công", { ip: req.ip, addressId });
        return successResponse(res, 200, "Lấy địa chỉ thành công", address.toJSON());
    } catch (error) {
        logger.error("Address/GetById thất bại", {
            ip: req.ip,
            error: error.message,
            stack: error.stack
        });

        return errorResponse(res, 500, "Có lỗi xảy ra khi lấy địa chỉ!");
    }
};

// Cập nhật địa chỉ
const updateAddress = async (req, res) => {
    try {
        const { addressId } = req.params;
        const { full_name, phone_number, street, ward, district, province, postal_code, is_default } = req.body;

        const address = await Address.findOne({ where: { address_id: addressId } });
        if (!address) {
            return errorResponse(res, 404, "Địa chỉ không tồn tại!");
        }

        // Nếu is_default = true, reset các địa chỉ khác của user
        if (is_default) {
            await Address.update({ is_default: false }, { where: { user_id: address.user_id } });
        }

        await Address.update(
            { full_name, phone_number, street, ward, district, province, postal_code, is_default },
            { where: { address_id: addressId } }
        );

        logger.info("Address/Update thành công", { ip: req.ip, addressId });
        return successResponse(res, 200, "Cập nhật địa chỉ thành công!");
    } catch (error) {
        logger.error("Address/Update thất bại", {
            ip: req.ip,
            error: error.message,
            stack: error.stack
        });

        return errorResponse(res, 500, "Có lỗi xảy ra khi cập nhật địa chỉ!");
    }
};

// Xóa địa chỉ
const deleteAddress = async (req, res) => {
    try {
        const { addressId } = req.params;

        const address = await Address.findOne({ where: { address_id: addressId } });
        if (!address) {
            return errorResponse(res, 404, "Địa chỉ không tồn tại!");
        }

        await Address.destroy({ where: { address_id: addressId } });

        logger.info("Address/Delete thành công", { ip: req.ip, addressId });
        return successResponse(res, 200, "Xóa địa chỉ thành công!");
    } catch (error) {
        logger.error("Address/Delete thất bại", {
            ip: req.ip,
            error: error.message,
            stack: error.stack
        });

        return errorResponse(res, 500, "Có lỗi xảy ra khi xóa địa chỉ!");
    }
};

module.exports = {
    createAddress,
    getAddress,
    getAddressById,
    updateAddress,
    deleteAddress
};
