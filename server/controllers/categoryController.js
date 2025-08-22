const { Category } = require('../models');
const { successResponse, errorResponse } = require('../utils/response');
const logger = require('../utils/logger');
const { Op } = require('sequelize');

const createCategory = async (req, res) => {
    try {
        const { category_name, description, parentId = null } = req.body;

        const existingCategory = await Category.findOne({ where: { category_name } });
        if (existingCategory) {
            logger.warn("Category/Create loại sản phẩm đã tồn tại", {
                ip: req.ip,
                body: req.body
            });
            return errorResponse(res, 400, "Loại sản phẩm đã tồn tại!");
        }

        const newCategory = await Category.create({ category_name, description, parentId });

        logger.info("Category/Create thành công", {
            ip: req.ip,
            category_id: newCategory.category_id
        });

        return successResponse(res, 201, "Tạo loại sản phẩm thành công!", newCategory.toJSON());
    } catch (error) {
        logger.error("Category/Create thất bại", {
            ip: req.ip,
            error: error.message,
            stack: error.stack
        });

        return errorResponse(res, 500, "Có lỗi xảy ra khi tạo loại sản phẩm!");
    }
};

const getCategory = async (req, res) => {
    try {
        const { count, rows } = await Category.findAndCountAll();

        logger.info("Category/GetAll thành công", {
            ip: req.ip,
            total: count
        });

        return successResponse(res, 200, "Lấy loại sản phẩm thành công", {
            total: count,
            rows
        });
    } catch (error) {
        logger.error("Category/GetAll thất bại", {
            ip: req.ip,
            error: error.message,
            stack: error.stack
        });

        return errorResponse(res, 500, "Có lỗi xảy ra khi lấy danh sách loại sản phẩm!");
    }
};

const updateCategory = async (req, res) => {
    try {
        const { categoryId } = req.params;
        const { category_name, description, parentId = null } = req.body;

        if (!categoryId) {
            logger.warn("Category/Update thiếu categoryId", { ip: req.ip });
            return errorResponse(res, 400, "Thiếu mã loại sản phẩm!");
        }

        // Kiểm tra trùng tên khi update
        if (category_name) {
            const existingCategory = await Category.findOne({
                where: { category_name, category_id: { [Op.ne]: categoryId } }
            });
            if (existingCategory) {
                return errorResponse(res, 400, "Tên loại sản phẩm đã tồn tại!");
            }
        }

        await Category.update(
            { category_name, description, parentId },
            { where: { category_id: categoryId } }
        );

        logger.info("Category/Update thành công", { ip: req.ip, categoryId });

        return successResponse(res, 200, "Cập nhật loại sản phẩm thành công!");
    } catch (error) {
        logger.error("Category/Update thất bại", {
            ip: req.ip,
            error: error.message,
            stack: error.stack
        });

        return errorResponse(res, 500, "Có lỗi xảy ra khi cập nhật loại sản phẩm!");
    }
};

const deleteCategory = async (req, res) => {
    try {
        const { categoryId } = req.params;

        if (!categoryId) {
            logger.warn("Category/Delete thiếu categoryId", { ip: req.ip });
            return errorResponse(res, 400, "Thiếu mã loại sản phẩm!");
        };

        const category = await Category.findByPk(categoryId);
        if (!category) {
            logger.warn("Category/Delete loại sản phẩm không tồn tại", { ip: req.ip });
            return errorResponse(res, 400, "Loại sản phẩm không tồn tại!");
        };

        if (category.is_delete) {
            logger.warn("Category/Delete loại sản phẩm đã bị xóa", { ip: req.ip });
            return errorResponse(res, 400, "Loại sản phẩm đã bị xóa!");
        };

        await Category.update({is_delete: true}, { where: { category_id: categoryId } });
        await Category.destroy({ where: { category_id: categoryId } });

        logger.info("Category/Delete thành công", { ip: req.ip, categoryId });

        return successResponse(res, 200, "Xóa loại sản phẩm thành công!");
    } catch (error) {
        logger.error("Category/Delete thất bại", {
            ip: req.ip,
            error: error.message,
            stack: error.stack
        });

        return errorResponse(res, 500, "Có lỗi xảy ra khi xóa loại sản phẩm!");
    }
};

module.exports = {
    createCategory,
    getCategory,
    updateCategory,
    deleteCategory
};
