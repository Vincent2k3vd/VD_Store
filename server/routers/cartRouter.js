const express = require('express');
const router = express.Router();

const cartController = require('../controllers/cartController');
const verifyToken = require('../middlewares/verifyToken');
const verifyRole = require('../middlewares/verifyRole');



/**
 * @route   GET /carts/user
 * @desc    Lấy giỏ hàng của user từ token
 * @access  User (role: 1)
 */
router.get('/user', verifyToken, cartController.getCartByUser);

/**
 * @route   GET /carts/:cartId
 * @desc    Lấy giỏ hàng theo cart_id
 * @access  User chính chủ
 */
router.get('/:cartId', verifyToken, cartController.getCartById);

/**
 * @route   POST /carts
 * @desc    Thêm sản phẩm vào giỏ hàng
 * @access  User (role: 1)
 * @body    { product_id, quantity, price, sku }
 */
router.post('/', verifyToken, cartController.createCart);

/**
 * @route   PATCH /carts/:cartItemId
 * @desc    Cập nhật số lượng sản phẩm trong giỏ
 * @access  User (role: 1)
 * @body    { quantity }
 */
router.patch('/:cartItemId', verifyToken, cartController.updateCartItem);

/**
 * @route   DELETE /carts/:cartItemId
 * @desc    Xóa sản phẩm khỏi giỏ
 * @access  User (role: 1)
 */
router.delete('/:cartItemId', verifyToken, cartController.removeCartItem);

/**
 * @route   GET /carts
 * @desc    Xem tất cả giỏ hàng (quản trị)
 * @access  Admin, Manager (role: 2,3)
 */
router.get('/', verifyToken, verifyRole([2, 3]), cartController.getAllCarts);

/**
 * @route   DELETE /carts
 * @desc    Xóa tất giỏ hàng
 * @access  
 */
router.delete('/', verifyToken, cartController.clearCart);

module.exports = router;
