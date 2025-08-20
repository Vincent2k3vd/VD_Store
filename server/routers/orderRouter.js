const express = require('express');
const router = express.Router();

const orderController = require('../controllers/orderController');
const verifyToken = require('../middlewares/verifyToken');
const verifyRole = require('../middlewares/verifyRole');

// Lấy tất cả đơn hàng (có thể filter theo user_id, status)
router.get(
    '/',
    verifyToken,
    verifyRole([2, 3]), // chỉ admin/manager mới lấy tất cả đơn hàng
    orderController.getOrders
);

// Lấy đơn hàng theo id
router.get(
    '/:orderId',
    verifyToken,
    verifyRole([1, 2, 3]), // user/admin/manager đều được xem đơn hàng của họ
    orderController.getOrderById
);

// Tạo đơn hàng mới (chỉ user)
router.post(
    '/',
    verifyToken,
    verifyRole([1]), // user
    orderController.createOrder
);

// Cập nhật đơn hàng (chỉ admin/manager)
router.put(
    '/:orderId',
    verifyToken,
    verifyRole([2, 3]), // admin/manager
    orderController.updateOrder
);

// Xóa đơn hàng (chỉ admin/manager)
router.delete(
    '/:orderId',
    verifyToken,
    verifyRole([2, 3]), // admin/manager
    orderController.deleteOrder
);

module.exports = router;
