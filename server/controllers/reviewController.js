const { Review, Product, User } = require('../models');
const { successResponse, errorResponse } = require('../utils/response');
const logger = require('../utils/logger');
const { Op } = require('sequelize');

// Tạo review mới
const createReview = async (req, res) => {
    try {
        const { product_id, rating, comment } = req.body;
        const user_id = req.user?.user_id || req.body.user_id; // lấy từ token hoặc body

        if (!product_id || !user_id || !rating) {
            logger.warn("Review/Create thiếu dữ liệu", { ip: req.ip, body: req.body });
            return errorResponse(res, 400, "Thiếu dữ liệu bắt buộc (product_id, user_id, rating)!");
        }

        // Check product tồn tại
        const product = await Product.findByPk(product_id);
        if (!product) {
            return errorResponse(res, 404, "Sản phẩm không tồn tại!");
        }

        // Check user đã review chưa
        const existingReview = await Review.findOne({ where: { product_id, user_id } });
        if (existingReview) {
            return errorResponse(res, 400, "Bạn đã đánh giá sản phẩm này rồi!");
        }

        const newReview = await Review.create({ product_id, user_id, rating, comment });

        logger.info("Review/Create thành công", {
            ip: req.ip,
            review_id: newReview.review_id
        });

        return successResponse(res, 201, "Tạo đánh giá thành công!", newReview.toJSON());
    } catch (error) {
        logger.error("Review/Create thất bại", { ip: req.ip, error: error.message, stack: error.stack });
        return errorResponse(res, 500, "Có lỗi xảy ra khi tạo đánh giá!");
    }
};

// Lấy review theo product
const getReviewsByProduct = async (req, res) => {
    try {
        const { productId } = req.params;

        if (!productId) {
            return errorResponse(res, 400, "Thiếu productId!");
        }

        const { count, rows } = await Review.findAndCountAll({
            where: { product_id: productId },
            include: [
                { model: User, as: 'user', attributes: ['user_id', 'username', 'email'] }
            ],
            order: [['created_at', 'DESC']]
        });

        logger.info("Review/GetByProduct thành công", { ip: req.ip, productId, total: count });

        return successResponse(res, 200, "Lấy danh sách đánh giá thành công", {
            total: count,
            rows
        });
    } catch (error) {
        logger.error("Review/GetByProduct thất bại", { ip: req.ip, error: error.message, stack: error.stack });
        return errorResponse(res, 500, "Có lỗi xảy ra khi lấy danh sách đánh giá!");
    }
};

// Cập nhật review
const updateReview = async (req, res) => {
    try {
        const { reviewId } = req.params;
        const { rating, comment } = req.body;
        const user_id = req.user?.user_id || req.body.user_id;

        const review = await Review.findByPk(reviewId);
        if (!review) {
            return errorResponse(res, 404, "Đánh giá không tồn tại!");
        }

        // Chỉ cho phép chủ review update
        if (review.user_id !== user_id) {
            return errorResponse(res, 403, "Bạn không có quyền sửa đánh giá này!");
        }

        await Review.update(
            { rating, comment },
            { where: { review_id: reviewId } }
        );

        logger.info("Review/Update thành công", { ip: req.ip, reviewId });

        return successResponse(res, 200, "Cập nhật đánh giá thành công!");
    } catch (error) {
        logger.error("Review/Update thất bại", { ip: req.ip, error: error.message, stack: error.stack });
        return errorResponse(res, 500, "Có lỗi xảy ra khi cập nhật đánh giá!");
    }
};

// Xóa review
const deleteReview = async (req, res) => {
    try {
        const { reviewId } = req.params;
        const user_id = req.user?.user_id || req.body.user_id;

        const review = await Review.findByPk(reviewId);
        if (!review) {
            return errorResponse(res, 404, "Đánh giá không tồn tại!");
        }

        // Chỉ cho phép chủ review hoặc admin xóa
        if (review.user_id !== user_id && !req.user?.isAdmin) {
            return errorResponse(res, 403, "Bạn không có quyền xóa đánh giá này!");
        }

        await Review.destroy({ where: { review_id: reviewId } });

        logger.info("Review/Delete thành công", { ip: req.ip, reviewId });

        return successResponse(res, 200, "Xóa đánh giá thành công!");
    } catch (error) {
        logger.error("Review/Delete thất bại", { ip: req.ip, error: error.message, stack: error.stack });
        return errorResponse(res, 500, "Có lỗi xảy ra khi xóa đánh giá!");
    }
};

module.exports = {
    createReview,
    getReviewsByProduct,
    updateReview,
    deleteReview
};
