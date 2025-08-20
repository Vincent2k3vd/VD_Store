const express = require('express');
const router = express.Router();

const addressController = require('../controllers/addressController');
const verifyToken = require('../middlewares/verifyToken');

// Lấy tất cả địa chỉ (có thể filter theo user_id)
router.get('/', verifyToken, addressController.getAddress);

// Lấy địa chỉ theo id
router.get('/:addressId', verifyToken, addressController.getAddressById);

// Tạo địa chỉ (chỉ user/admin)
router.post(
    '/',
    verifyToken,
    addressController.createAddress
);

// Cập nhật địa chỉ (chỉ user/admin)
router.put(
    '/:addressId',
    verifyToken,
    addressController.updateAddress
);

// Xóa địa chỉ (chỉ user/admin)
router.delete(
    '/:addressId',
    verifyToken,
    addressController.deleteAddress
);

module.exports = router;
