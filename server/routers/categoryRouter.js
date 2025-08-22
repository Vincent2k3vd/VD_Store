const express = require('express');
const router = express.Router();

const categoryController = require('../controllers/categoryController');
const verifyToken = require('../middlewares/verifyToken');
const verifyRole = require('../middlewares/verifyRole');

/**
 * @route   GET /categories
 * @desc    Lấy tất cả danh mục (categories)
 * @access  Public
 * @response
 *          200: { total, page, limit, totalPages, data: [Category] }
 */
router.get('/', categoryController.getCategory);

/**
 * @route   POST /categories
 * @desc    Tạo mới danh mục
 * @access  Admin/Manager (role: 2,3)
 * @header  Authorization: Bearer <token>
 * @body    { category_name: 'string', description?: 'string' }
 * @response
 *          201: { Category }
 *          400: Bad Request (thiếu dữ liệu)
 *          401: Unauthorized
 *          403: Forbidden (role không đủ)
 */
router.post('/', verifyToken, verifyRole([2, 3]), categoryController.createCategory);

/**
 * @route   PUT /categories/:categoryId
 * @desc    Cập nhật thông tin danh mục
 * @access  Admin/Manager (role: 2,3)
 * @header  Authorization: Bearer <token>
 * @param   categoryId - ID danh mục
 * @body    { category_name?: 'string', description?: 'string' }
 * @response
 *          200: { updatedCategory }
 *          400: Bad Request
 *          401: Unauthorized
 *          403: Forbidden
 *          404: Category not found
 */
router.put('/:categoryId', verifyToken, verifyRole([2, 3]), categoryController.updateCategory);

/**
 * @route   DELETE /categories/:categoryId
 * @desc    Xóa danh mục
 * @access  Admin/Manager (role: 2,3)
 * @header  Authorization: Bearer <token>
 * @param   categoryId - ID danh mục
 * @response
 *          200: { message: 'Category deleted' }
 *          401: Unauthorized
 *          403: Forbidden
 *          404: Category not found
 */
router.delete('/:categoryId', verifyToken, verifyRole([2, 3]), categoryController.deleteCategory);

module.exports = router;
