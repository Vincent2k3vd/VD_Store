const { Brand } = require('../models');
const { successResponse, errorResponse } = require('../utils/response');
const logger = require('../utils/logger');
const { Op } = require('sequelize');

const createBrand = async (req, res) => {
    try {
        const { brand_name, description } = req.body;

        // Kiểm tra trùng tên brand
        const existingBrand = await Brand.findOne({ where: { brand_name } });
        if (existingBrand) {
            logger.warn("Brand/Create thương hiệu đã tồn tại", {
                ip: req.ip,
                body: req.body
            });
            return errorResponse(res, 400, "Thương hiệu đã tồn tại!");
        };

        const newBrand = await Brand.create({ brand_name, description });

        logger.info("Brand/Create thành công", {
            ip: req.ip,
            brand_id: newBrand.brand_id
        });

        return successResponse(res, 201, "Tạo thương hiệu thành công!", newBrand.toJSON());
    } catch (error) {
        logger.error("Brand/Create thất bại", {
            ip: req.ip,
            error: error.message,
            stack: error.stack
        });

        return errorResponse(res, 500, "Có lỗi xảy ra khi tạo thương hiệu!");
    }
};

const getBrand = async (req, res) => {
    try {
        const { count, rows } = await Brand.findAndCountAll();

        logger.info("Brand/GetAll thành công", {
            ip: req.ip,
            total: count
        });

        return successResponse(res, 200, "Lấy thương hiệu thành công", {
            total: count,
            data: rows
        });
    } catch (error) {
        logger.error("Brand/GetAll thất bại", {
            ip: req.ip,
            error: error.message,
            stack: error.stack
        });

        return errorResponse(res, 500, "Có lỗi xảy ra khi lấy danh sách thương hiệu!");
    }
};

const updateBrand = async (req, res) => {
    try {
        const { brandId } = req.params;
        const { brand_name, description } = req.body;

        if (!brandId) {
            logger.warn("Brand/Update thiếu brandId", { ip: req.ip });
            return errorResponse(res, 400, "Thiếu mã thương hiệu!");
        };

        if (brand_name) {
            const existingBrand = await Brand.findOne({
                where: {
                    brand_name,
                    brand_id: { [Op.ne]: brandId }
                }
            });
            if (existingBrand) {
                return errorResponse(res, 400, "Tên thương hiệu đã tồn tại!");
            }
        };

        await Brand.update(
            { brand_name, description },
            { where: { brand_id: brandId } }
        );

        logger.info("Brand/Update thành công", { ip: req.ip, brandId });

        return successResponse(res, 200, "Cập nhật thương hiệu thành công!");
    } catch (error) {
        logger.error("Brand/Update thất bại", {
            ip: req.ip,
            error: error.message,
            stack: error.stack
        });

        return errorResponse(res, 500, "Có lỗi xảy ra khi cập nhật thương hiệu!");
    };
};

const deleteBrand = async (req, res) => {
    try {
        const { brandId } = req.params;

        if (!brandId) {
            logger.warn("Brand/Delete thiếu brandId", { ip: req.ip });
            return errorResponse(res, 400, "Thiếu mã thương hiệu!");
        }

        const brand = await Brand.findByPk(brandId);

        if (!brand) {
            logger.warn("Brand/Delete Brand không tồn tại", { ip: req.ip });
            return errorResponse(res, 404, "Brand không tồn tại!");
        };

        if (brand.is_delete) {
            logger.warn("Brand/Delete Brand đã bị xóa", { ip: req.ip });
            return errorResponse(res, 400, "Brand đã bị xóa!");
        };

        await Brand.update({is_delete: true}, { where: { brand_id: brandId } });
        await Brand.destroy({ where: { brand_id: brandId } });

        logger.info("Brand/Delete thành công", { ip: req.ip, brandId });

        return successResponse(res, 200, "Xóa thương hiệu thành công!");
    } catch (error) {
        logger.error("Brand/Delete thất bại", {
            ip: req.ip,
            error: error.message,
            stack: error.stack
        });

        return errorResponse(res, 500, "Có lỗi xảy ra khi xóa thương hiệu!");
    }
};

module.exports = {
    createBrand,
    getBrand,
    updateBrand,
    deleteBrand
};
