import { useEffect, useState } from "react";
import {
  CheckCircle,
  Package,
  Truck,
  Clock,
  MapPin,
  Phone,
  User,
  ArrowRight,
  Home,
  FileText,
} from "lucide-react";

const OrderSuccessPage = () => {
  const [orderDetails, setOrderDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading order details từ API
    const fetchOrderDetails = () => {
      // Lấy thông tin từ localStorage hoặc từ props/params
      const checkoutItem = JSON.parse(
        localStorage.getItem("checkoutItem") || "{}"
      );

      const mockOrderDetails = {
        orderId: "ORD" + Date.now(),
        orderDate: new Date().toLocaleDateString("vi-VN"),
        orderTime: new Date().toLocaleTimeString("vi-VN"),
        status: "confirmed",
        paymentMethod: "cod",
        shippingMethod: "standard",
        estimatedDelivery: "2-4 ngày làm việc",
        items: checkoutItem.name
          ? [checkoutItem]
          : [
              {
                name: "iPhone 15 Pro Max 256GB",
                quantity: 1,
                price: 29990000,
                thumbnail:
                  "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=150&h=150&fit=crop",
              },
            ],
        shippingAddress: {
          fullName: "Nguyễn Văn A",
          phone: "0123456789",
          address: "123 Đường Nguyễn Huệ, Phường Bến Nghé, Quận 1, TP.HCM",
        },
        totalAmount: checkoutItem.price
          ? checkoutItem.price * checkoutItem.quantity
          : 29990000,
        shippingFee: 15000,
      };

      setTimeout(() => {
        setOrderDetails(mockOrderDetails);
        setLoading(false);
      }, 1000);
    };

    fetchOrderDetails();
  }, []);

  const handleNavigateToOrders = () => {
    // Trong thực tế sẽ dùng navigate('/orders')
    window.location.href = "/orders";
  };

  const handleContinueShopping = () => {
    // Clear checkout data và về trang chủ
    localStorage.removeItem("checkoutItem");
    window.location.href = "/";
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "confirmed":
        return "text-green-600 bg-green-50 border-green-200";
      case "processing":
        return "text-blue-600 bg-blue-50 border-blue-200";
      case "shipping":
        return "text-orange-600 bg-orange-50 border-orange-200";
      default:
        return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "confirmed":
        return "Đã xác nhận";
      case "processing":
        return "Đang xử lý";
      case "shipping":
        return "Đang giao hàng";
      default:
        return "Chưa xác định";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Đang tải thông tin đơn hàng...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Success Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6 animate-pulse">
            <CheckCircle className="w-14 h-14 text-green-600" />
          </div>
          <h1 className="text-4xl font-bold text-slate-800 mb-3">
            Đặt hàng thành công! 🎉
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Cảm ơn bạn đã tin tưởng và mua hàng tại cửa hàng của chúng tôi. Đơn
            hàng của bạn đang được xử lý và sẽ sớm được giao đến địa chỉ của
            bạn.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Order Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Information Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold flex items-center gap-3">
                  <FileText className="w-6 h-6 text-blue-600" />
                  Thông tin đơn hàng
                </h2>
                <span
                  className={`px-4 py-2 rounded-full text-sm font-medium border ${getStatusColor(
                    orderDetails.status
                  )}`}
                >
                  ✓ {getStatusText(orderDetails.status)}
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Mã đơn hàng</p>
                    <p className="text-lg font-bold text-blue-600">
                      #{orderDetails.orderId}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Ngày đặt hàng</p>
                    <p className="font-semibold">
                      {orderDetails.orderDate} lúc {orderDetails.orderTime}
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">
                      Phương thức thanh toán
                    </p>
                    <p className="font-semibold">
                      💰{" "}
                      {orderDetails.paymentMethod === "cod"
                        ? "Thanh toán khi nhận hàng (COD)"
                        : "Khác"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">
                      Dự kiến giao hàng
                    </p>
                    <p className="font-semibold text-orange-600">
                      🚚 {orderDetails.estimatedDelivery}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Shipping Address Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-semibold flex items-center gap-3 mb-4">
                <MapPin className="w-6 h-6 text-green-600" />
                Địa chỉ giao hàng
              </h2>
              <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-5 border border-green-100">
                <div className="flex items-center gap-3 mb-3">
                  <User className="w-5 h-5 text-gray-600" />
                  <span className="text-lg font-semibold text-gray-800">
                    {orderDetails.shippingAddress.fullName}
                  </span>
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <Phone className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-700">
                    {orderDetails.shippingAddress.phone}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gray-600 mt-1" />
                  <span className="text-gray-700 leading-relaxed">
                    {orderDetails.shippingAddress.address}
                  </span>
                </div>
              </div>
            </div>

            {/* Order Items Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-semibold flex items-center gap-3 mb-4">
                <Package className="w-6 h-6 text-orange-600" />
                Sản phẩm đã đặt ({orderDetails.items.length} sản phẩm)
              </h2>
              <div className="space-y-4">
                {orderDetails.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl border border-orange-100"
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.name}
                      className="w-20 h-20 rounded-xl object-cover shadow-md"
                    />
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-gray-800 mb-1">
                        {item.name}
                      </h4>
                      <p className="text-gray-600 mb-2">
                        Số lượng:{" "}
                        <span className="font-semibold">{item.quantity}</span>
                      </p>
                      <p className="text-sm text-gray-500">
                        Đơn giá: {item.price.toLocaleString("vi-VN")}đ
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-orange-600">
                        {(item.price * item.quantity).toLocaleString("vi-VN")}đ
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Summary & Actions */}
          <div className="space-y-6">
            {/* Order Summary Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                💳 Tóm tắt đơn hàng
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between text-gray-600">
                  <span>Tạm tính</span>
                  <span className="font-semibold">
                    {orderDetails.totalAmount.toLocaleString("vi-VN")}đ
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Phí vận chuyển</span>
                  <span className="font-semibold">
                    {orderDetails.shippingFee.toLocaleString("vi-VN")}đ
                  </span>
                </div>
                <hr className="border-gray-200" />
                <div className="flex justify-between text-xl font-bold text-blue-600">
                  <span>Tổng cộng</span>
                  <span>
                    {(
                      orderDetails.totalAmount + orderDetails.shippingFee
                    ).toLocaleString("vi-VN")}
                    đ
                  </span>
                </div>
              </div>
            </div>

            {/* Tracking Info Card */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-6 border-2 border-blue-200">
              <div className="flex items-center gap-3 mb-4">
                <Truck className="w-6 h-6 text-blue-600" />
                <h3 className="text-lg font-semibold text-blue-900">
                  📦 Theo dõi đơn hàng
                </h3>
              </div>
              <p className="text-blue-800 mb-4 leading-relaxed">
                Chúng tôi sẽ gửi thông báo qua SMS và email khi đơn hàng được xử
                lý, đóng gói và giao hàng.
              </p>
              <div className="flex items-center gap-2 text-blue-700">
                <Clock className="w-5 h-5" />
                <span className="font-semibold">
                  Dự kiến giao trong {orderDetails.estimatedDelivery}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              <button
                onClick={handleNavigateToOrders}
                className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-3"
              >
                <FileText className="w-5 h-5" />
                Xem chi tiết đơn hàng
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={handleContinueShopping}
                className="w-full py-4 bg-white hover:bg-gray-50 text-gray-700 font-semibold rounded-xl border-2 border-gray-200 hover:border-gray-300 transition-all duration-300 flex items-center justify-center gap-3 shadow-md"
              >
                <Home className="w-5 h-5" />
                Tiếp tục mua sắm
              </button>
            </div>

            {/* Support Info Card */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-100 rounded-xl p-5 border-2 border-amber-200">
              <h4 className="font-bold text-amber-800 mb-3 flex items-center gap-2">
                ❓ Cần hỗ trợ?
              </h4>
              <p className="text-sm text-amber-700 mb-4 leading-relaxed">
                Liên hệ với chúng tôi nếu bạn có bất kỳ câu hỏi nào về đơn hàng
                hoặc cần hỗ trợ.
              </p>
              <div className="space-y-2 text-sm text-amber-800">
                <p className="font-semibold">📞 Hotline: 1900-1234</p>
                <p className="font-semibold">📧 Email: support@example.com</p>
                <p className="font-semibold">💬 Chat: 8:00 - 22:00 hàng ngày</p>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline Steps */}
        <div className="mt-10 bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-6 text-center">
            🚀 Quy trình xử lý đơn hàng
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 bg-green-100 text-green-600 rounded-full text-2xl font-bold mb-4 mx-auto">
                ✓
              </div>
              <h4 className="font-bold text-green-800 mb-2">
                1. Xác nhận đơn hàng
              </h4>
              <p className="text-sm text-green-700 leading-relaxed">
                Đơn hàng đã được xác nhận và đang chuẩn bị hàng trong 2-24 giờ
              </p>
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 bg-orange-100 text-orange-600 rounded-full text-2xl font-bold mb-4 mx-auto">
                2
              </div>
              <h4 className="font-bold text-orange-800 mb-2">
                2. Đóng gói & vận chuyển
              </h4>
              <p className="text-sm text-orange-700 leading-relaxed">
                Sản phẩm sẽ được đóng gói cẩn thận và bàn giao cho đơn vị vận
                chuyển
              </p>
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full text-2xl font-bold mb-4 mx-auto">
                3
              </div>
              <h4 className="font-bold text-blue-800 mb-2">
                3. Nhận hàng & thanh toán
              </h4>
              <p className="text-sm text-blue-700 leading-relaxed">
                Kiểm tra kỹ sản phẩm và thanh toán khi nhận hàng (COD)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;
