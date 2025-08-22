const express = require('express');
const router = express.Router();

const shippingController = require('../controllers/shipComtroller');
const verifyToken = require('../middlewares/verifyToken');
const verifyRole = require('../middlewares/verifyRole');

/**
 * @route   GET /shippings
 * @desc    Lấy tất cả phương thức vận chuyển
 * @access  Public
 * @response
 *          200: { total, rows: [Shipping] }
 */
router.get('/', shippingController.getAllShippings);

/**
 * @route   POST /shippings
 * @desc    Tạo mới phương thức vận chuyển
 * @access  Admin/Manager (role: 2,3)
 * @header  Authorization: Bearer <token>
 * @body    { name: string, description?: string, price: number, estimated_days: number, status?: 'active' | 'inactive' }
 * @response
 *          201: { Shipping }
 *          400: Bad Request (thiếu dữ liệu hoặc trùng tên)
 *          401: Unauthorized
 *          403: Forbidden
 */
router.post('/',verifyToken, verifyRole([2, 3]), shippingController.createShipping);

/**
 * @route   PUT /shippings/:shippingId
 * @desc    Cập nhật phương thức vận chuyển
 * @access  Admin/Manager (role: 2,3)
 * @header  Authorization: Bearer <token>
 * @param   shippingId - ID phương thức vận chuyển
 * @body    { name?: string, description?: string, price?: number, estimated_days?: number, status?: 'active' | 'inactive' }
 * @response
 *          200: { message: 'Shipping updated' }
 *          400: Bad Request
 *          401: Unauthorized
 *          403: Forbidden
 *          404: Shipping not found
 */
router.put('/:shippingId', verifyToken, verifyRole([2, 3]), shippingController.updateShipping);

/**
 * @route   DELETE /shippings/:shippingId
 * @desc    Xóa phương thức vận chuyển (set status = inactive)
 * @access  Admin/Manager (role: 2,3)
 * @header  Authorization: Bearer <token>
 * @param   shippingId - ID phương thức vận chuyển
 * @response
 *          200: { message: 'Shipping deleted (inactive)' }
 *          401: Unauthorized
 *          403: Forbidden
 *          404: Shipping not found
 */
router.delete('/:shippingId', verifyToken, verifyRole([2, 3]), shippingController.deleteShipping);

module.exports = router;
