const express = require('express');
const router = express.Router();

const reviewController = require('../controllers/reviewController');
const verifyToken = require('../middlewares/verifyToken');
const verifyRole = require('../middlewares/verifyRole');

/**
 * @route   GET /reviews/product/:productId
 * @desc    Lấy tất cả review theo productId
 * @access  Public
 * @param   productId - ID sản phẩm
 * @response
 *          200: { total, rows: [Review] }
 *          400: Bad Request (thiếu productId)
 *          404: Product not found
 */
router.get('/product/:productId', reviewController.getReviewsByProduct);

/**
 * @route   POST /reviews
 * @desc    Tạo mới review cho sản phẩm
 * @access  Người dùng đã đăng nhập (role: 1,2,3)
 * @header  Authorization: Bearer <token>
 * @body    { product_id: number, rating: number, comment?: string }
 * @response
 *          201: { Review }
 *          400: Bad Request (thiếu dữ liệu hoặc đã review)
 *          401: Unauthorized
 *          404: Product not found
 */
router.post('/',verifyToken, reviewController.createReview);

/**
 * @route   PUT /reviews/:reviewId
 * @desc    Cập nhật review (chỉ chủ review)
 * @access  Người dùng đã đăng nhập (role: 1,2,3)
 * @header  Authorization: Bearer <token>
 * @param   reviewId - ID review
 * @body    { rating?: number, comment?: string }
 * @response
 *          200: { message: 'Review updated' }
 *          400: Bad Request
 *          401: Unauthorized
 *          403: Forbidden (không phải chủ review)
 *          404: Review not found
 */
router.put('/:reviewId', verifyToken, reviewController.updateReview);

/**
 * @route   DELETE /reviews/:reviewId
 * @desc    Xóa review (chủ review hoặc admin)
 * @access  Người dùng đã đăng nhập
 * @header  Authorization: Bearer <token>
 * @param   reviewId - ID review
 * @response
 *          200: { message: 'Review deleted' }
 *          401: Unauthorized
 *          403: Forbidden
 *          404: Review not found
 */
router.delete('/:reviewId', verifyToken, reviewController.deleteReview);

module.exports = router;
