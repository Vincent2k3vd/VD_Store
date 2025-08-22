const express = require('express');
const router = express.Router();

const brandController = require('../controllers/brandComtroller');
const verifyToken = require('../middlewares/verifyToken');
const verifyRole = require('../middlewares/verifyRole');

/**
 * @route   GET /api/brands
 * @desc    Lấy danh sách tất cả brand
 * @access  Public
 * @headers None
 */
router.get('/', brandController.getBrand);

/**
 * @route   POST /api/brands
 * @desc    Tạo brand mới (chỉ cho Admin/Manager)
 * @access  Private (Role: [2,3])
 * @headers Authorization: Bearer <token>
 * @body    {
 *             "brand_name": "Apple",
 *             "description": "Thương hiệu nổi tiếng về điện thoại"
 *          }
 */
router.post('/', verifyToken, verifyRole([2, 3]), brandController.createBrand);

/**
 * @route   PUT /api/brands/:brandId
 * @desc    Cập nhật thông tin brand theo ID (chỉ cho Admin/Manager)
 * @access  Private (Role: [2,3])
 * @headers Authorization: Bearer <token>
 * @body    {
 *             "brand_name": "Samsung",
 *             "description": "Thương hiệu điện tử hàng đầu Hàn Quốc"
 *          }
 */
router.put('/:brandId', verifyToken, verifyRole([2, 3]), brandController.updateBrand);

/**
 * @route   DELETE /api/brands/:brandId
 * @desc    Xóa brand theo ID (chỉ cho Admin/Manager)
 * @access  Private (Role: [2,3])
 * @headers Authorization: Bearer <token>

 */
router.delete('/:brandId', verifyToken, verifyRole([2, 3]), brandController.deleteBrand);

module.exports = router;
