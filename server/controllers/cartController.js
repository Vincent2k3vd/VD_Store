const { User, Cart, CartItem, Product, sequelize } = require('../models');
const logger = require('../utils/logger');
const { successResponse, errorResponse } = require('../utils/response');

/**
 * Thêm sản phẩm vào giỏ hàng
 */
const createCart = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const user_id = req.user.userId;
    const { product_id, quantity = 1, sku } = req.body;

    // Check user
    const user = await User.findByPk(user_id, { transaction: t });
    if (!user) {
      await t.rollback();
      return errorResponse(res, 404, 'Người dùng không tồn tại');
    }

    // Check product (và lấy giá trực tiếp từ DB)
    const product = await Product.findByPk(product_id, { transaction: t });
    if (!product) {
      await t.rollback();
      return errorResponse(res, 404, 'Sản phẩm không tồn tại');
    }

    // Tạo giỏ nếu chưa có
    let cart = await Cart.findOne({ where: { user_id }, transaction: t });
    if (!cart) {
      cart = await Cart.create({ user_id, quantity: 0 }, { transaction: t });
    }

    // Check cartItem
    let cartItem = await CartItem.findOne({
      where: { cart_id: cart.cart_id, product_id },
      transaction: t
    });

    if (cartItem) {
      cartItem.quantity += quantity;
      await cartItem.save({ transaction: t });
    } else {
      cartItem = await CartItem.create({
        cart_id: cart.cart_id,
        product_id,
        quantity,
        sku,
        price: product.price,
        total_amount: quantity * product.price
      }, { transaction: t });
    }

    // Update tổng số lượng giỏ hàng
    cart.quantity += quantity;
    await cart.save({ transaction: t });

    await t.commit();
    logger.info("Cart/CreateCart: Tạo mới giỏ hàng thành công", { ip: req.ip, cart_item_id: cartItem.cart_item_id });
    return successResponse(res, 200, 'Thêm sản phẩm vào giỏ thành công', cartItem);
  } catch (error) {
    await t.rollback();
    logger.error('Cart/CreateCart thất bại', { error: error.message, stack: error.stack, ip: req.ip });
    return errorResponse(res, 500, 'Lỗi máy chủ, vui lòng thử lại sau');
  }
};


/**
 * Lấy tất cả giỏ hàng (có phân trang)
 */
const getAllCarts = async (req, res) => {
  try {
    let { page, limit } = req.query;

    page = parseInt(page) || 1;
    limit = parseInt(limit) || 10;
    const offset = (page - 1) * limit;

    const { count, rows } = await Cart.findAndCountAll({
      limit,
      offset,
      distinct: true,
      include: [
        {
          model: CartItem,
          as: 'cartItems',
          include: [{ model: Product, as: 'product' }]
        }
      ],
      order: [['created_at', 'DESC']]
    });

    logger.info("Cart/GetAllCarts: Lấy danh sách giỏ hàng thành công", { ip: req.ip, cart_item_id});
    return successResponse(res, 200, 'Lấy danh sách giỏ hàng thành công', {
      total: count,
      page,
      limit,
      totalPages: Math.ceil(count / limit),
      data: rows
    });
  } catch (error) {
    logger.error('Cart/GetAllCarts thất bại', {error: error.message, stack: error.stack, ip: req.ip});
    return errorResponse(res, 500, 'Lỗi máy chủ, vui lòng thử lại sau!');
  }
};


/**
 * Lấy giỏ hàng theo cart_id
 */
const getCartById = async (req, res) => {
  try {

    const cartId = req.params.cartId;

    const cart = await Cart.findByPk(cartId, {
      include: [
        {
          model: CartItem,
          as: 'cartItems',
          include: [{ model: Product, as: 'product' }]
        }
      ]
    });

    if (!cart) return errorResponse(res, 404, 'Giỏ hàng không tồn tại');

    logger.info("Cart/GetCartById: Lấy giỏ hàng thành công", { ip: req.ip, cart_item_id});
    return successResponse(res, 200, 'Lấy giỏ hàng thành công', cart);
  } catch (error) {
    logger.error('Cart/GetCartById thất bại', {error: error.message, stack: error.stack, ip: req.ip});
    return errorResponse(res, 500, 'Lỗi máy chủ, vui lòng thử lại sau!');
  };
};


/**
 * Lấy giỏ hàng theo user
 */
const getCartByUser = async (req, res) => {
  try {
    const user_id  = req.user.userId;

    const cart = await Cart.findOne({
      where: { user_id },
      include: [
        {
          model: CartItem,
          as: 'cartItems',
          include: [{ model: Product, as: 'product' }]
        }
      ]
    });

    if (!cart) return successResponse(res, 200, 'Giỏ hàng trống', []);

    ogger.info("Cart/GetCartByUser: lấy giỏ hàng thành công", { ip: req.ip, cart_item_id});
    return successResponse(res, 200, 'Lấy giỏ hàng thành công', cart);
  } catch (error) {
    logger.error('Cart/GetCartByUser thất bại', error);
    return errorResponse(res, 500, 'Lỗi máy chủ, vui lòng thử lại sau!');
  };
};

/**
 * Cập nhật số lượng sản phẩm trong giỏ
 */
const updateCartItem = async (req, res) => {
  try {
   
    const  cart_item_id  = req.params.cartItemId;

    const { quantity } = req.body;

    const cartItem = await CartItem.findByPk(cart_item_id);
    if (!cartItem){
      logger.warn("Cart/UpdateCartItem", {ip: req.ip})
      return errorResponse(res, 404, 'Sản phẩm trong giỏ không tồn tại');
    }

    const total_amount = quantity * cartItem.price
    cartItem.quantity = quantity;

    await cartItem.save();

    logger.info("Cart/UpdateCartItem: Cập nhật thành công", { ip: req.ip, cart_item_id});
    return successResponse(res, 200, 'Cập nhật số lượng thành công',{total_amount, cartItem});
  } catch (error) {
    logger.error('Cart/UpdateCartItem thất bại', {error: error.message, stack: error.stack, ip: req.ip});
    return errorResponse(res, 500, 'Lỗi máy chủ, vui lòng thử lại sau!');
  };
};

/**
 * Xóa 1 sản phẩm trong giỏ
 */
const removeCartItem = async (req, res) => {
  try {
    const cart_item_id = req.params.cartItemId;

    const cartItem = await CartItem.findByPk(cart_item_id);
    if (!cartItem) {
      logger.warn("", {ip: req.ip, })
      return errorResponse(res, 404, 'Sản phẩm trong giỏ không tồn tại');
    }

    await cartItem.destroy();

    logger.info("Cart/RemoveCartItem: xóa thành công", { ip: req.ip, cart_item_id});
    return successResponse(res, 200, 'Xóa sản phẩm thành công');
  } catch (error) {
    logger.error('Cart/RemoveCartItem thất bại', {error: error.message, stack: error.stack, ip: req.ip});
    return errorResponse(res, 500, 'Lỗi máy chủ, vui lòng thử lại sau!');
  }
};

/**
 * Xóa toàn bộ giỏ hàng theo user
 */
const clearCart = async (req, res) => {
  try {
    const  user_id = req.user.userId;

    const cart = await Cart.findOne({ where: { user_id } });
    if (!cart) return errorResponse(res, 404, 'Giỏ hàng không tồn tại');

    await CartItem.destroy({ where: { cart_id: cart.cart_id } });
    logger.info("Cart/ClearCart: xóa hết thành công", { ip: req.ip, cart_item_id});
    return successResponse(res, 200, 'Xóa toàn bộ giỏ hàng thành công');
  } catch (error) {
    logger.error('Cart/ClearCart thất bại', {error: error.message, stack: error.stack, ip: req.ip});

    return errorResponse(res, 500, 'Lỗi máy chủ, vui lòng thử lại sau!');
  };
};

module.exports = {
  createCart,
  getAllCarts,
  getCartById,
  getCartByUser,
  updateCartItem,
  removeCartItem,
  clearCart
};
