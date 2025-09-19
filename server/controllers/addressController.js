const { Address } = require('../models');
const { successResponse, errorResponse } = require('../utils/response');
const logger = require('../utils/logger');

// Tạo địa chỉ mới
const createAddress = async (req, res) => {
    try {
        const userId = req.user.userId;
        const { full_name, phone_number, street, ward, district, province, postal_code, is_default = false } = req.body.data;

        // Check trùng địa chỉ
        const existAddress = await Address.findOne({
            where: {
                user_id: userId,
                full_name,
                phone_number,
                street,
                ward,
                district,
                province,
                postal_code
            }
        });

        if (existAddress) {
            logger.warn("Address/Create trùng địa chỉ")
            return errorResponse(res, 400, "Địa chỉ này đã tồn tại!");
        };

        if (is_default) {
            await Address.update({ is_default: false }, { where: { user_id: userId } });
        };

        const newAddress = await Address.create({
            user_id: userId,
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
            user_id: userId,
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

const getAddress = async (req, res) => {
    try {
        const { count, rows } = await Address.findAndCountAll();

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
        const userId = req.user.userId

        const addresses = await Address.findAll({
            where: { user_id: userId },
            order: [["is_default", "DESC"], ["updated_at", "DESC"]]
        });

        if (!addresses) {
            logger.warn("Address/GetById địa chỉ không tồn tại");
            return errorResponse(res, 404, "Địa chỉ không tồn tại!");
        };

        logger.info("Address/GetById thành công", { ip: req.ip, userId });
        return successResponse(res, 200, "Lấy địa chỉ thành công", addresses);
    } catch (error) {
        logger.error("Address/GetById thất bại", {
            ip: req.ip,
            error: error.message,
            stack: error.stack
        });

        return errorResponse(res, 500, "Có lỗi xảy ra khi lấy địa chỉ!");
    }
};

const updateAddress = async (req, res) => {
    try {

        const { addressId } = req.params;
        const { full_name, phone_number, street, ward, district, province, postal_code } = req.body.data;

        // Tìm địa chỉ theo ID
        const address = await Address.findOne({ where: { address_id: addressId } });
        if (!address) {
            logger.warn("Address/updateAddress địa chỉ không tồn tại");
            return errorResponse(res, 404, "Địa chỉ không tồn tại!");
        }

        // Cập nhật bằng instance (chắc chắn ghi vào DB)
        await address.update({
            full_name,
            phone_number,
            street,
            ward,
            district,
            province,
            postal_code
        });

        // In ra dữ liệu đã update (log + response)
        logger.info("Address/Update thành công", {
            ip: req.ip,
            addressId,
            updatedData: address.toJSON()
        });

        return successResponse(res, 200, "Cập nhật địa chỉ thành công!", address);
    } catch (error) {
        logger.error("Address/Update thất bại", {
            ip: req.ip,
            error: error.message,
            stack: error.stack
        });

        return errorResponse(res, 500, "Có lỗi xảy ra khi cập nhật địa chỉ!");
    }
};



// Set địa chỉ mặc định
const setDefaultAddress = async (req, res) => {
    try {
        const userId = req.user.userId;
        const { addressId } = req.params;

        if (!addressId) {
            logger.warn("Address/SetDefault thiếu id địa chỉ", { ip: req.ip });
            return errorResponse(res, 400, "Thiếu id địa chỉ!");
        }

        // Kiểm tra địa chỉ có tồn tại và thuộc user không
        const address = await Address.findOne({ where: { address_id: addressId, user_id: userId } });
        if (!address) {
            logger.warn("Address/SetDefault địa chỉ không tồn tại hoặc không thuộc user", { ip: req.ip });
            return errorResponse(res, 404, "Địa chỉ không tồn tại!");
        }

        // Reset tất cả địa chỉ của user về false
        await Address.update({ is_default: false }, { where: { user_id: userId } });

        // Set địa chỉ này thành mặc định
        await Address.update({ is_default: true }, { where: { address_id: addressId } });

        logger.info("Address/SetDefault thành công", { ip: req.ip, userId, addressId });
        return successResponse(res, 200, "Cập nhật địa chỉ mặc định thành công!");
    } catch (error) {
        logger.error("Address/SetDefault thất bại", {
            ip: req.ip,
            error: error.message,
            stack: error.stack
        });
        return errorResponse(res, 500, "Có lỗi xảy ra khi cập nhật địa chỉ mặc định!");
    }
};


// Xóa địa chỉ
const deleteAddress = async (req, res) => {
    try {
        const { addressId } = req.params;

        const address = await Address.findOne({ where: { address_id: addressId } });
        if (!address) {
            logger.warn("Address/deleteAddress địa chỉ không tồn tại")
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
    setDefaultAddress,
    deleteAddress
};
