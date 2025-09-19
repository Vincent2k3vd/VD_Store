import { useEffect, useState } from "react";
import { getOrderByUserId } from "../../services/orderService";

import {
  Package,
  ShoppingBag,
  MapPin,
  User,
  Phone,
  Calendar,
  Eye,
  RefreshCw,
  Filter,
  Search,
  Clock,
  CheckCircle,
  XCircle,
  Truck,
  AlertCircle,
} from "lucide-react";

const OrdersTab = () => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const statusConfig = {
    pending: {
      label: "Chờ xử lý",
      color: "bg-yellow-100 text-yellow-800 border-yellow-200",
      icon: Clock,
      bgColor: "bg-yellow-50",
    },
    confirmed: {
      label: "Đã xác nhận",
      color: "bg-blue-100 text-blue-800 border-blue-200",
      icon: CheckCircle,
      bgColor: "bg-blue-50",
    },
    processing: {
      label: "Đang xử lý",
      color: "bg-purple-100 text-purple-800 border-purple-200",
      icon: RefreshCw,
      bgColor: "bg-purple-50",
    },
    shipped: {
      label: "Đang giao hàng",
      color: "bg-indigo-100 text-indigo-800 border-indigo-200",
      icon: Truck,
      bgColor: "bg-indigo-50",
    },
    delivered: {
      label: "Đã giao hàng",
      color: "bg-green-100 text-green-800 border-green-200",
      icon: CheckCircle,
      bgColor: "bg-green-50",
    },
    cancelled: {
      label: "Đã hủy",
      color: "bg-red-100 text-red-800 border-red-200",
      icon: XCircle,
      bgColor: "bg-red-50",
    },
  };

  const fetchOrderUser = async () => {
    try {
      setLoading(true);
      const res = await getOrderByUserId();
      if (res?.success) {
        const ordersData = res.data.data || [];
        setOrders(ordersData);
        setFilteredOrders(ordersData);
      }
    } catch (error) {
      console.error("Lỗi khi lấy đơn hàng:", error);
    } finally {
      setLoading(false);
    }
  };

  const filterOrders = () => {
    let filtered = orders;

    if (searchTerm) {
      filtered = filtered.filter(
        (order) =>
          order.order_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.order_address.full_name
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
      );
    }

    if (selectedStatus !== "all") {
      filtered = filtered.filter((order) => order.status === selectedStatus);
    }

    setFilteredOrders(filtered);
  };

  useEffect(() => {
    fetchOrderUser();
  }, []);

  useEffect(() => {
    filterOrders();
  }, [searchTerm, selectedStatus, orders]);

  const OrderSkeleton = () => (
    <div className="bg-white rounded-xl border border-gray-200 p-6 animate-pulse">
      <div className="flex justify-between items-center border-b pb-4 mb-4">
        <div className="h-6 bg-gray-200 rounded w-48"></div>
        <div className="h-6 bg-gray-200 rounded-full w-24"></div>
      </div>
      <div className="space-y-3 mb-4">
        <div className="h-4 bg-gray-200 rounded w-full"></div>
        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
      </div>
      <div className="space-y-2 mb-4">
        <div className="h-4 bg-gray-200 rounded w-full"></div>
        <div className="h-4 bg-gray-200 rounded w-2/3"></div>
      </div>
      <div className="flex justify-between items-center pt-4 border-t">
        <div className="h-4 bg-gray-200 rounded w-32"></div>
        <div className="h-6 bg-gray-200 rounded w-24"></div>
      </div>
    </div>
  );

  const EmptyState = () => (
    <div className="text-center py-16">
      <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
        <Package className="w-12 h-12 text-gray-400" />
      </div>
      <h4 className="text-xl font-semibold text-gray-900 mb-2">
        Chưa có đơn hàng nào
      </h4>
      <p className="text-gray-600 mb-8 max-w-md mx-auto">
        Khi bạn đặt hàng, các đơn hàng sẽ được hiển thị tại đây để bạn có thể
        theo dõi
      </p>
      <button className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors duration-200">
        <ShoppingBag className="w-5 h-5 mr-2" />
        Bắt đầu mua sắm
      </button>
    </div>
  );

  const StatusBadge = ({ status }) => {
    const config = statusConfig[status] || statusConfig.pending;
    const Icon = config.icon;

    return (
      <span
        className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium border ${config.color}`}
      >
        <Icon className="w-4 h-4 mr-1.5" />
        {config.label}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="flex items-center">
            <Package className="w-6 h-6 text-blue-600 mr-3" />
            <h3 className="text-xl font-bold text-gray-900">
              Đơn hàng của bạn
            </h3>
          </div>
        </div>
        <div className="p-6 space-y-6">
          {[...Array(3)].map((_, index) => (
            <OrderSkeleton key={index} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Package className="w-6 h-6 text-blue-600 mr-3" />
            <h3 className="text-xl font-bold text-gray-900">
              Đơn hàng của bạn
            </h3>
            <span className="ml-3 px-2 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
              {orders.length}
            </span>
          </div>
          <button
            onClick={fetchOrderUser}
            disabled={loading}
            className="inline-flex items-center px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors duration-200 disabled:opacity-50"
          >
            <RefreshCw
              className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`}
            />
            Làm mới
          </button>
        </div>
      </div>

      {/* Filters */}
      {orders.length > 0 && (
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm kiếm theo mã đơn hoặc tên người nhận..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Status Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="pl-10 pr-8 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              >
                <option value="all">Tất cả trạng thái</option>
                {Object.entries(statusConfig).map(([key, config]) => (
                  <option key={key} value={key}>
                    {config.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="p-6">
        {filteredOrders.length === 0 ? (
          orders.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="text-center py-12">
              <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">
                Không tìm thấy đơn hàng nào phù hợp
              </p>
            </div>
          )
        ) : (
          <div className="space-y-6">
            {filteredOrders.map((order) => {
              const statusInfo =
                statusConfig[order.status] || statusConfig.pending;

              return (
                <div
                  key={order.order_id}
                  className={`group border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-200 ${statusInfo.bgColor}`}
                >
                  {/* Header */}
                  <div className="flex justify-between items-center p-6 bg-white border-b border-gray-100">
                    <div className="flex items-center space-x-4">
                      <Package className="w-5 h-5 text-gray-500" />
                      <div>
                        <h4 className="font-bold text-gray-900 text-lg">
                          {order.order_code}
                        </h4>
                        <div className="flex items-center text-sm text-gray-600 mt-1">
                          <Calendar className="w-4 h-4 mr-1" />
                          {new Date(order.created_at).toLocaleDateString(
                            "vi-VN"
                          )}{" "}
                          {new Date(order.created_at).toLocaleTimeString(
                            "vi-VN",
                            { hour: "2-digit", minute: "2-digit" }
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <StatusBadge status={order.status} />
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="px-6 py-4 bg-gray-50">
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                      <div className="text-sm">
                        <div className="flex items-center space-x-4 mb-1">
                          <div className="flex items-center">
                            <User className="w-3.5 h-3.5 text-gray-400 mr-1" />
                            <span className="font-medium text-gray-900">
                              {order.order_address.full_name}
                            </span>
                          </div>
                          <div className="flex items-center">
                            <Phone className="w-3.5 h-3.5 text-gray-400 mr-1" />
                            <span className="text-gray-700">
                              {order.order_address.phone_number}
                            </span>
                          </div>
                        </div>
                        <p className="text-gray-600">
                          {order.order_address.address_line},{" "}
                          {order.order_address.ward}, {order.order_address.city}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Items Preview */}
                  <div className="px-6 py-4">
                    <div className="space-y-3">
                      {order.order_items.slice(0, 2).map((item) => (
                        <div
                          key={item.order_item_id}
                          className="flex justify-between items-center text-sm"
                        >
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                              <Package className="w-5 h-5 text-gray-400" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">
                                {item.product.product_name}
                              </p>
                              <p className="text-gray-600">
                                Số lượng: {item.quantity}
                              </p>
                            </div>
                          </div>
                          <span className="font-semibold text-gray-900">
                            {Number(item.price).toLocaleString("vi-VN")}₫
                          </span>
                        </div>
                      ))}

                      {order.order_items.length > 2 && (
                        <p className="text-sm text-gray-600 text-center py-2">
                          và {order.order_items.length - 2} sản phẩm khác...
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex justify-between items-center px-6 py-4 bg-white border-t border-gray-100">
                    <div className="text-sm text-gray-600">
                      {order.order_items.length} sản phẩm
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600 mb-1">Tổng cộng</p>
                      <p className="font-bold text-xl text-blue-600">
                        {Number(order.total_amount).toLocaleString("vi-VN")}₫
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h4 className="text-xl font-bold text-gray-900">
                  Chi tiết đơn hàng {selectedOrder.order_code}
                </h4>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                >
                  <XCircle className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="space-y-6">
                {/* Status and Date */}
                <div className="flex justify-between items-start">
                  <StatusBadge status={selectedOrder.status} />
                  <div className="text-right text-sm text-gray-600">
                    <p>Ngày đặt hàng</p>
                    <p className="font-medium">
                      {new Date(selectedOrder.created_at).toLocaleDateString(
                        "vi-VN"
                      )}{" "}
                      {new Date(selectedOrder.created_at).toLocaleTimeString(
                        "vi-VN",
                        { hour: "2-digit", minute: "2-digit" }
                      )}
                    </p>
                  </div>
                </div>

                {/* All Items */}
                <div>
                  <h5 className="font-semibold text-gray-900 mb-4">
                    Sản phẩm đã đặt
                  </h5>
                  <div className="space-y-4">
                    {selectedOrder.order_items.map((item) => (
                      <div
                        key={item.order_item_id}
                        className="flex justify-between items-center p-4 bg-gray-50 rounded-lg"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                            <Package className="w-6 h-6 text-gray-400" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">
                              {item.product.product_name}
                            </p>
                            <p className="text-sm text-gray-600">
                              Số lượng: {item.quantity}
                            </p>
                          </div>
                        </div>
                        <span className="font-semibold text-gray-900">
                          {Number(item.price).toLocaleString("vi-VN")}₫
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Total */}
                <div className="border-t pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-gray-900">
                      Tổng cộng
                    </span>
                    <span className="text-2xl font-bold text-blue-600">
                      {Number(selectedOrder.total_amount).toLocaleString(
                        "vi-VN"
                      )}
                      ₫
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrdersTab;
