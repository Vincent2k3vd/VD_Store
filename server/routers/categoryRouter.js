const express = require('express');
const router = express.Router();

const categoryController = require('../controllers/categoryController');
const verifyToken = require('../middlewares/verifyToken');
const verifyRole = require('../middlewares/verifyRole');

// Lấy tất cả category
router.get('/', categoryController.getCategory);

// Tạo category (chỉ admin)
router.post(
    '/',
    verifyToken,
    verifyRole([2,3]),
    categoryController.createCategory
);

// Cập nhật category (chỉ admin)
router.put(
    '/:categoryId',
    verifyToken,
    verifyRole([2,3]),
    categoryController.updateCategory
);

// Xóa category (chỉ admin)
router.delete(
    '/:categoryId',
    verifyToken,
    verifyRole([2,3]),
    categoryController.deleteCategory
);

module.exports = router;
