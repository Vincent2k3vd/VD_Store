const express = require('express');
const router = express.Router();

const addressController = require('../controllers/addressController');
const verifyToken = require('../middlewares/verifyToken');
const verifyRole = require('../middlewares/verifyRole');

/**
 * @route   GET /api/addresses
 * @desc    Lấy tất cả địa chỉ (có thể filter theo user_id)
 * @access  Private (Yêu cầu JWT Token)
 * @headers {Authorization: Bearer <token>}
 * @query   user_id (optional) - lọc theo người dùng
 * @response 200 {
 *   "success": true,
 *   "message": "Danh sách địa chỉ",
 *   "data": [
 *      { "id": 1, "user_id": 1, "street": "123 Lê Lợi", "city": "HCM" }
 *   ]
 * }
 */
router.get('/', verifyToken, verifyRole([2, 3]), addressController.getAddress);

/**
 * @route   GET /api/addresses/:addressId
 * @desc    Lấy địa chỉ theo ID
 * @access  Private (Yêu cầu JWT Token)
 * @headers {Authorization: Bearer <token>}
 * @params  {addressId} - ID của địa chỉ
 * @response 200 {
 *   "success": true,
 *   "message": "Chi tiết địa chỉ",
 *   "data": { "id": 1, "user_id": 1, "street": "123 Lê Lợi", "city": "HCM" }
 * }
 */
router.get('/userId', verifyToken, addressController.getAddressById);

/**
 * @route   POST /api/addresses
 * @desc    Tạo địa chỉ mới (chỉ user/admin)
 * @access  Private (Yêu cầu JWT Token)
 * @headers {Authorization: Bearer <token>}
 * @body    {
 *   "full_name": "Văn Dự 2",
 *   "phone_number": "0939210223",
 *   "street": "123 Lê Lợi",
 *   "ward": "Bến Nghé",
 *   "district": "Quận 1",
 *   "city": "HCM",
 *   "postal_code": "374865",
 *   "is_default": true
 * }
 * @response 201 {
 *   "success": true,
 *   "message": "Tạo địa chỉ thành công",
 *   "data": { "id": 1, "street": "123 Lê Lợi", "city": "HCM", "374865", "is_default" }
 * }
 */
router.post('/', verifyToken, addressController.createAddress);

/**
 * @route   PUT /api/addresses/:addressId
 * @desc    Cập nhật địa chỉ (chỉ user/admin)
 * @access  Private (Yêu cầu JWT Token)
 * @headers {Authorization: Bearer <token>}
 * @params  {addressId} - ID của địa chỉ
 * @body    {
 *   "full_name": "Văn Dự 2",
 *   "phone_number": "0939210223",
 *   "street": "123 Lê Lợi",
 *   "ward": "Bến Nghé",
 *   "district": "Quận 1",
 *   "city": "HCM",
 *   "postal_code": "374865",
 *   "is_default": true
 * }
 * @response 200 {
 *   "success": true,
 *   "message": "Cập nhật địa chỉ thành công",
 *   "data": { "id": 1, "street": "123 Lê Lợi", "city": "HCM", "374865", "is_default" }
 * }
 */
router.put('/:addressId', verifyToken, addressController.updateAddress);

/**
 * @route   PUT /api/addresses/:addressId
 * @desc    Cập nhật địa chỉ (chỉ user/admin)
 * @access  Private (Yêu cầu JWT Token)
 * @headers {Authorization: Bearer <token>}
 * @params  {addressId} - ID của địa chỉ
 */
router.patch('/:addressId/default', verifyToken, addressController.setDefaultAddress);

/**
 * @route   DELETE /api/addresses/:addressId
 * @desc    Xóa địa chỉ (chỉ user/admin)
 * @access  Private (Yêu cầu JWT Token)
 * @headers {Authorization: Bearer <token>}
 * @params  {addressId} - ID của địa chỉ
 * @response 200 {
 *   "success": true,
 *   "message": "Xóa địa chỉ thành công"
 * }
 */
router.delete('/:addressId', verifyToken, addressController.deleteAddress);

module.exports = router;
