const express = require('express');
const router = express.Router();

const brandComtroller = require('../controllers/brandComtroller');
const verifyToken = require('../middlewares/verifyToken');
const verifyRole = require('../middlewares/verifyRole');

// Lấy tất cả category
router.get('/', brandComtroller.getBrand);

// Tạo category (chỉ admin)
router.post(
    '/',
    verifyToken,
    verifyRole([2,3]),
    brandComtroller.createBrand
);

// Cập nhật category (chỉ admin)
router.put(
    '/:brandId',
    verifyToken,
    verifyRole([2,3]),
    brandComtroller.updateBrand
);

// Xóa category (chỉ admin)
router.delete(
    '/:brandId',
    verifyToken,
    verifyRole([2,3]),
    brandComtroller.deleteBrand
);

module.exports = router;
