const express = require('express');
const router = express.Router();

const orderController = require('../controllers/orderController');
const verifyToken = require('../middlewares/verifyToken');
const verifyRole = require('../middlewares/verifyRole');

/**
 * @route   GET /orders
 * @desc    Lấy tất cả đơn hàng (admin, manager), có search và phân trang
 * @access  Admin, Manager (role: 2,3)
 * @header  Authorization: Bearer <token>
 * @query   page (default: 1)
 * @query   limit (default: 10)
 * @query   search (optional - search theo order_id)
 * @response
 *          200: { total, page, limit, totalPages, data: [Order] }
 */
router.get('/', verifyToken, verifyRole([2, 3]), orderController.getAllOrder);

/**
 * @route   GET /orders/user
 * @desc    Lấy tất cả đơn hàng của user (từ token)
 * @access  User
 */
router.get('/user', verifyToken, orderController.getOrders);

/**
 * @route   GET /orders/:orderId
 * @desc    Lấy thông tin đơn hàng theo ID
 * @access  User, Admin, Manager (role: 1,2,3)
 */
router.get('/:orderId', verifyToken, orderController.getOrderById);

/**
 * @route   POST /orders
 * @desc    Tạo đơn hàng mới
 * @access  User (role: 1)
 */
router.post('/', verifyToken, orderController.createOrder);

/**
 * @route   PATCH /orders/:orderId
 * @desc    Cập nhật thông tin đơn hàng (status)
 * @access  Admin, Manager (role: 2,3)
 */
router.patch( '/:orderId', verifyToken, verifyRole([2, 3]), orderController.updateOrder);

/**
 * @route   DELETE /orders/:orderId
 * @desc    Xóa đơn hàng
 * @access  Admin, Manager (role: 2,3)
 */
router.delete('/:orderId', verifyToken, verifyRole([2, 3]), orderController.deleteOrder);

module.exports = router;
