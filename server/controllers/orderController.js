const { Order, OrderItem, OrderAddress, Product, User, Payment } = require('../models');
const { successResponse, errorResponse } = require('../utils/response');
const logger = require('../utils/logger');
const { Op } = require('sequelize');

const createOrder = async (req, res) => {
  try {
    const { total_amount, status = 'pending', items = [], address, payment_method = 'cod' } = req.body;
    const user_id = req.user.userId;

    if (!items.length) {
      return errorResponse(res, 400, "Đơn hàng phải có ít nhất 1 sản phẩm!");
    }

    const orderCode = `ORD${Date.now()}`;
    const newOrder = await Order.create({
      user_id,
      total_amount,
      status,
      order_code: orderCode,
      payment_method
    });

    const orderItems = [];
    for (const item of items) {
      const product = await Product.findByPk(item.product_id);
      if (!product) {
        throw new Error(`Sản phẩm ${item.product_id} không tồn tại`);
      }
      if (product.stock < item.quantity) {
        throw new Error(`Sản phẩm ${product.product_name} không đủ hàng`);
      }

      await product.update({ stock: product.stock - item.quantity });

      orderItems.push({
        order_id: newOrder.order_id,
        product_id: item.product_id,
        quantity: item.quantity,
        price: item.price
      });
    }

    await OrderItem.bulkCreate(orderItems);

    if (address) {
      const newOrderAddress = await OrderAddress.create({
        order_id: newOrder.order_id,
        full_name: address.full_name,
        phone_number: address.phone_number,
        address_line: address.street,
        ward: address.ward,
        city: address.province,
        postal_code: address.postal_code,
        country: 'Việt Nam'
      });

      await newOrder.update({ order_address_id: newOrderAddress.order_address_id });
    }

    const orderDetail = await Order.findOne({
      where: { order_id: newOrder.order_id },
      include: [
        { model: OrderItem, as: 'order_items', include: [{ model: Product, as: 'product' }] },
        { model: OrderAddress, as: 'order_address' },
        { model: Payment, as: 'payments' }
      ]
    });

    logger.info("Order/Create thành công", { ip: req.ip, order_id: newOrder.order_id });
    return successResponse(res, 201, "Tạo đơn hàng thành công!", orderDetail);

  } catch (error) {
    logger.error("Order/Create thất bại", { ip: req.ip, error: error.message, stack: error.stack });
    return errorResponse(res, 500, error.message || "Có lỗi xảy ra khi tạo đơn hàng!");
  }
};

const getAllOrder = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const offset = (page - 1) * limit;
        const search = req.query.search || null;

        const where = {};
        if (search) {
            where[Op.or] = [
                { order_id: { [Op.like]: `%${search}%` } },
                { '$customer.email$': { [Op.like]: `%${search}%` } },
                { '$order_address.phone_number$': { [Op.like]: `%${search}%` } }
            ];
        }


        const { rows: data, count: total } = await Order.findAndCountAll({
            where,
            attributes: ["order_id", "total_amount", "status", "created_at"],
            include: [
                {
                    model: User,
                    as: 'customer',
                    attributes: ["user_id", "email"]
                },
                {
                    model: OrderAddress,
                    as: 'order_address',
                    attributes: ["order_address_id", "full_name", "phone_number", "address_line", "city", "postal_code", "country"]
                },
                {
                    model: OrderItem,
                    as: 'order_items',
                    attributes: ["order_item_id", "product_id", "quantity", "price"]
                }
            ],
            order: [['created_at', 'DESC']],
            limit,
            offset
        });

        logger.info("Order/GetAll success", { ip: req.ip });
        return successResponse(res, 200, "Lấy danh sách đơn hàng thành công!", {
            total,
            page,
            limit,
            data
        });
    } catch (error) {
        logger.error("Get all order error", {
            error: error.message,
            stack: error.stack,
            ip: req.ip
        });
        return errorResponse(res, 500, "Lỗi máy chủ, vui lòng thử lại sau!");
    }
};


const getOrders = async (req, res) => {
    try {
        const user_id = req.user.userId;

        const orders = await Order.findAndCountAll({
            where: { user_id: user_id },
            include: [
                { model: OrderItem, as: 'order_items', include: [{ model: Product, as: 'product' }] },
                { model: OrderAddress, as: 'order_address' }
            ],
            order: [['created_at', 'DESC']]
        });

        logger.info("Order/GetByUser thành công", { ip: req.ip, total: orders.count });
        return successResponse(res, 200, "Lấy danh sách đơn hàng thành công", { total: orders.count, data: orders.rows });
    } catch (error) {
        logger.error("Order/GetByUser thất bại", { ip: req.ip, error: error.message, stack: error.stack });
        return errorResponse(res, 500, "Có lỗi xảy ra khi lấy danh sách đơn hàng!");
    }
};


// Lấy chi tiết 1 đơn hàng
const getOrderById = async (req, res) => {
    try {
        const { orderId } = req.params;
        const order = await Order.findOne({
            where: { order_id: orderId },
            include: [
                { model: OrderItem, as: 'order_items', include: [{ model: Product, as: 'product' }] },
                { model: OrderAddress, as: 'order_address' }
            ]
        });

        if (!order) return errorResponse(res, 404, "Đơn hàng không tồn tại!");

        logger.info("Order/GetById thành công", { ip: req.ip, orderId });
        return successResponse(res, 200, "Lấy đơn hàng thành công", order);
    } catch (error) {
        logger.error("Order/GetById thất bại", { ip: req.ip, error: error.message, stack: error.stack });
        return errorResponse(res, 500, "Có lỗi xảy ra khi lấy đơn hàng!");
    }
};

// Cập nhật trạng thái đơn hàng
const updateOrder = async (req, res) => {
    try {
        const { orderId } = req.params;
        const { status } = req.body;

        const order = await Order.findOne({ where: { order_id: orderId } });
        if (!order) return errorResponse(res, 404, "Đơn hàng không tồn tại!");
        if (status === 'completed') {
            await Payment.update({ payment_status: 'completed' }, { where: { order_id: orderId } });
        }

        await Order.update({ status }, { where: { order_id: orderId } });

        logger.info("Order/Update thành công", { ip: req.ip, orderId });
        return successResponse(res, 200, "Cập nhật đơn hàng thành công!");
    } catch (error) {
        logger.error("Order/Update thất bại", { ip: req.ip, error: error.message, stack: error.stack });
        return errorResponse(res, 500, "Có lỗi xảy ra khi cập nhật đơn hàng!");
    }
};

// Xóa đơn hàng
const deleteOrder = async (req, res) => {
    try {
        const { orderId } = req.params;

        const order = await Order.findOne({ where: { order_id: orderId } });
        if (!order) return errorResponse(res, 404, "Đơn hàng không tồn tại!");

        await Order.destroy({ where: { order_id: orderId } });

        logger.info("Order/Delete thành công", { ip: req.ip, orderId });
        return successResponse(res, 200, "Xóa đơn hàng thành công!");
    } catch (error) {
        logger.error("Order/Delete thất bại", { ip: req.ip, error: error.message, stack: error.stack });
        return errorResponse(res, 500, "Có lỗi xảy ra khi xóa đơn hàng!");
    }
};

module.exports = {
    createOrder,
    getAllOrder,
    getOrders,
    getOrderById,
    updateOrder,
    deleteOrder
};
