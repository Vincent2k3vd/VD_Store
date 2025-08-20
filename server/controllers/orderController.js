const { Order, OrderItem, OrderAddress, Product } = require('../models');
const { successResponse, errorResponse } = require('../utils/response');
const logger = require('../utils/logger');
const { Sequelize } = require('sequelize');

// Tạo đơn hàng mới
const createOrder = async (req, res) => {
    try {
        const { user_id, total_amount, status = 'pending', items = [], address } = req.body;

        if (!items.length) {
            return errorResponse(res, 400, "Đơn hàng phải có ít nhất 1 sản phẩm!");
        }

        // Tạo đơn hàng
        const newOrder = await Order.create({ user_id, total_amount, status });

        // Tạo order items
        const orderItems = items.map(item => ({
            order_id: newOrder.order_id,
            product_id: item.product_id,
            quantity: item.quantity,
            price: item.price
        }));
        await OrderItem.bulkCreate(orderItems);

        // Tạo order address
        if (address) {
            await OrderAddress.create({
                order_id: newOrder.order_id,
                full_name: address.full_name,
                phone_number: address.phone_number,
                address_line: address.address_line,
                city: address.city,
                postal_code: address.postal_code,
                country: address.country
            });
        }

        const orderDetail = await Order.findOne({
            where: { order_id: newOrder.order_id },
            include: [
                { model: OrderItem, as: 'order_items', include: [{ model: Product, as: 'product' }] },
                { model: OrderAddress, as: 'order_address' }
            ]
        });

        logger.info("Order/Create thành công", { ip: req.ip, order_id: newOrder.order_id });
        return successResponse(res, 201, "Tạo đơn hàng thành công!", orderDetail);
    } catch (error) {
        logger.error("Order/Create thất bại", { ip: req.ip, error: error.message, stack: error.stack });
        return errorResponse(res, 500, "Có lỗi xảy ra khi tạo đơn hàng!");
    }
};

// Lấy tất cả đơn hàng, có thể filter theo user
const getOrders = async (req, res) => {
    try {
        const { user_id, status } = req.query;
        const where = {};
        if (user_id) where.user_id = user_id;
        if (status) where.status = status;

        const orders = await Order.findAndCountAll({
            where,
            include: [
                { model: OrderItem, as: 'order_items', include: [{ model: Product, as: 'product' }] },
                { model: OrderAddress, as: 'order_address' }
            ],
            order: [['created_at', 'DESC']]
        });

        logger.info("Order/GetAll thành công", { ip: req.ip, total: orders.count });
        return successResponse(res, 200, "Lấy danh sách đơn hàng thành công", { total: orders.count, data: orders.rows });
    } catch (error) {
        logger.error("Order/GetAll thất bại", { ip: req.ip, error: error.message, stack: error.stack });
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
        const { status, total_amount } = req.body;

        const order = await Order.findOne({ where: { order_id: orderId } });
        if (!order) return errorResponse(res, 404, "Đơn hàng không tồn tại!");

        await Order.update({ status, total_amount }, { where: { order_id: orderId } });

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
    getOrders,
    getOrderById,
    updateOrder,
    deleteOrder
};
