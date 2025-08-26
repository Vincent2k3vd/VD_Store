const { User, Cart, CartItem, Product } = require('../models');
const logger = require('../utils/logger');
const { successResponse, errorResponse } = require('../utils/response');

/**
 * Thêm sản phẩm vào giỏ hàng
 */
const createCart = async (req, res) => {
  try {
    const user_id = req.user.userId;
    const { product_id, quantity } = req.body;

    const user = await User.findByPk(user_id);
    if (!user) {
      logger.warn("Cart/Creat: Người dùng không tồn tại");
      return errorResponse(res, 404, 'Người dùng không tồn tại');
    }

    let cart = await Cart.findOne({ where: { user_id } });
    if (!cart) {
      cart = await Cart.create({ user_id });
    }

    let cartItem = await CartItem.findOne({
      where: { cart_id: cart.cart_id, product_id }
    });

    if (cartItem) {

      cartItem.quantity += quantity;
      await cartItem.save();
    } else {
      const product = await Product.findByPk(product_id);
      if (!product) {
        logger.warn("Cart/Creat: sản phẩm không tồn tại");
        return errorResponse(res, 404, 'Sản phẩm không tồn tại');
      }

      cartItem = await CartItem.create({
        cart_id: cart.cart_id,
        product_id,
        quantity,
        price: product.price
      });
    }

    logger.info("Cart/CreateCart: Tạo mới giỏ hàng thành công", { ip: req.ip, cart_item_id});
    return successResponse(res, 200, 'Thêm sản phẩm vào giỏ thành công', cartItem);
  } catch (error) {
    logger.error('Cart/CreatCart thất bại', {error: error.message, stack: error.stack, ip: req.ip});
    return errorResponse(res, 500, 'Lỗi máy chủ, vui lòng thử lại sau');
  };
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
