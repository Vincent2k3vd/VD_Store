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

    // Kiểm tra user tồn tại
    const user = await User.findByPk(user_id);
    if (!user) return errorResponse(res, 404, 'Người dùng không tồn tại');

    // Tìm hoặc tạo giỏ hàng cho user
    let cart = await Cart.findOne({ where: { user_id } });
    if (!cart) {
      cart = await Cart.create({ user_id });
    }

    // Kiểm tra sản phẩm có trong giỏ chưa
    let cartItem = await CartItem.findOne({
      where: { cart_id: cart.cart_id, product_id }
    });

    if (cartItem) {
      // Nếu có thì update số lượng
      cartItem.quantity += quantity;
      await cartItem.save();
    } else {
      // Nếu chưa thì thêm mới
      const product = await Product.findByPk(product_id);
      if (!product) return errorResponse(res, 404, 'Sản phẩm không tồn tại');

      cartItem = await CartItem.create({
        cart_id: cart.cart_id,
        product_id,
        quantity,
        price: product.price
      });
    }

    return successResponse(res, 200, 'Thêm sản phẩm vào giỏ thành công', cartItem);
  } catch (error) {
    logger.error('Create cart error', error);
    return errorResponse(res, 500, 'Lỗi server khi thêm sản phẩm vào giỏ');
  }
};

/**
 * Lấy tất cả giỏ hàng (có phân trang)
 */
const getAllCarts = async (req, res) => {
  try {
    let { page, limit } = req.query;

    // Nếu không truyền thì mặc định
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

    return successResponse(res, 200, 'Lấy danh sách giỏ hàng thành công', {
      total: count,
      page,
      limit,
      totalPages: Math.ceil(count / limit),
      data: rows
    });
  } catch (error) {
    logger.error('Get all carts error', error);
    return errorResponse(res, 500, 'Lỗi server khi lấy danh sách giỏ hàng');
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

    return successResponse(res, 200, 'Lấy giỏ hàng thành công', cart);
  } catch (error) {
    logger.error('Get cart by id error', error);
    return errorResponse(res, 500, 'Lỗi server khi lấy giỏ hàng');
  }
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

    return successResponse(res, 200, 'Lấy giỏ hàng thành công', cart);
  } catch (error) {
    logger.error('Get cart error', error);
    return errorResponse(res, 500, 'Lỗi server khi lấy giỏ hàng');
  }
};

/**
 * Cập nhật số lượng sản phẩm trong giỏ
 */
const updateCartItem = async (req, res) => {
  try {
   
    const  cart_item_id  = req.params.cartItemId;
    console.log(cart_item_id);
    const { quantity } = req.body;

    const cartItem = await CartItem.findByPk(cart_item_id);
    if (!cartItem) return errorResponse(res, 404, 'Sản phẩm trong giỏ không tồn tại');

    const total_amount = quantity * cartItem.price

    cartItem.quantity = quantity;
    await cartItem.save();

    return successResponse(res, 200, 'Cập nhật số lượng thành công',{total_amount, cartItem});
  } catch (error) {
    logger.error('Update cart item error', error);
    return errorResponse(res, 500, 'Lỗi server khi cập nhật giỏ hàng');
  }
};

/**
 * Xóa 1 sản phẩm trong giỏ
 */
const removeCartItem = async (req, res) => {
  try {
    const cart_item_id = req.params.cartItemId;

    const cartItem = await CartItem.findByPk(cart_item_id);
    if (!cartItem) return errorResponse(res, 404, 'Sản phẩm trong giỏ không tồn tại');

    await cartItem.destroy();

    return successResponse(res, 200, 'Xóa sản phẩm thành công');
  } catch (error) {
    logger.error('Remove cart item error', error);
    return errorResponse(res, 500, 'Lỗi server khi xóa sản phẩm trong giỏ');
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

    return successResponse(res, 200, 'Xóa toàn bộ giỏ hàng thành công');
  } catch (error) {
    logger.error('Clear cart error', error);
    return errorResponse(res, 500, 'Lỗi server khi xóa toàn bộ giỏ hàng');
  }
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
