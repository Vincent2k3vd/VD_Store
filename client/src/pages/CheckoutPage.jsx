import { useEffect, useState } from "react";
import { CreditCard, Truck, Package, MapPin, Globe } from "lucide-react";
import { getAddressByUserId } from "../services/addressService";
import { createOrder } from "../services/orderService";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { createPaymentUrl } from "../services/paymentService";

const CheckoutPage = () => {
  const [shippingMethod, setShippingMethod] = useState("standard");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState("vn");
  const navigator = useNavigate();

  const fetchAddress = async () => {
    try {
      const res = await getAddressByUserId();
      const addressList = res.data?.data || [];
      setAddresses(addressList);

      const defaultAddr = addressList.find((a) => a.is_default);
      if (defaultAddr) {
        setSelectedAddress(defaultAddr);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchAddress();
  }, []);

  const cartItems = JSON.parse(localStorage.getItem("checkoutItem"))
    ? [JSON.parse(localStorage.getItem("checkoutItem"))]
    : [];

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shippingFee = shippingMethod === "express" ? 30000 : 15000;

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      alert("Vui lòng chọn địa chỉ giao hàng");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        address: selectedAddress,
        shipping_method: shippingMethod,
        payment_method: paymentMethod,
        total_amount: totalPrice + shippingFee,
        items: cartItems,
      };

      // 1. Tạo đơn hàng
      const res = await createOrder(payload);
      const orderId = res.data?.order_id;

      if (!orderId) {
        toast.error("Không lấy được mã đơn hàng!");
        return;
      }

      toast.success("Đặt hàng thành công!");

      if (paymentMethod === "vnpay") {
        const totalAmount = totalPrice + shippingFee;
        const response = await createPaymentUrl({
          amount: totalAmount,
          bankCode: "VNBANK",
          language,
          orderId,
        });

        const paymentUrl = response.data?.paymentUrl; // BE phải trả về key này
        console.log(paymentUrl);
        // if (paymentUrl) {
        //   window.location.href = paymentUrl; // 🚀 Redirect thẳng sang VNPAY
        // } else {
        //   toast.error("Không tạo được link thanh toán VNPAY");
        // }
      } else {
        // 3. Các phương thức khác thì về trang success hoặc history
        navigator("/order-success", { state: { orderId } });
      }
    } catch (error) {
      console.error(error);
      toast.error("Đặt hàng thất bại!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-10">
        {/* Left */}
        <div className="lg:col-span-2 space-y-6">
          {/* Address */}
          <div className="bg-white rounded-2xl shadow p-6 space-y-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <MapPin className="w-5 h-5 text-blue-600" />
              Địa chỉ giao hàng
            </h2>
            <div className="space-y-3">
              {addresses.map((addr) => (
                <label
                  key={addr.address_id}
                  className="flex items-start gap-3 p-3 border rounded-xl cursor-pointer hover:bg-slate-50"
                >
                  <input
                    type="radio"
                    name="address"
                    checked={selectedAddress?.address_id === addr.address_id}
                    onChange={() => setSelectedAddress(addr)} // ✅ chọn object
                  />
                  <div>
                    <p className="font-medium">
                      {addr.full_name} - {addr.phone_number}
                    </p>
                    <p className="text-sm text-gray-600">
                      {addr.street}, {addr.ward}, {addr.district},{" "}
                      {addr.province} ({addr.postal_code})
                    </p>
                    {addr.is_default && (
                      <span className="text-xs text-white bg-blue-500 px-2 py-1 rounded-md">
                        Mặc định
                      </span>
                    )}
                  </div>
                </label>
              ))}
            </div>
          </div>
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              <Globe className="w-4 h-4 inline mr-2" />
              Ngôn ngữ giao diện
            </label>
            <select
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="vn">🇻🇳 Tiếng Việt</option>
              <option value="en">🇺🇸 English</option>
            </select>
          </div>
          {/* Shipping */}
          <div className="bg-white rounded-2xl shadow p-6 space-y-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Truck className="w-5 h-5 text-green-600" />
              Phương thức vận chuyển
            </h2>
            <div className="space-y-3">
              <label className="flex items-center gap-3 p-3 border rounded-xl cursor-pointer hover:bg-slate-50">
                <input
                  type="radio"
                  name="shipping"
                  checked={shippingMethod === "standard"}
                  onChange={() => setShippingMethod("standard")}
                />
                Giao tiêu chuẩn (2-4 ngày) - 15,000đ
              </label>
              <label className="flex items-center gap-3 p-3 border rounded-xl cursor-pointer hover:bg-slate-50">
                <input
                  type="radio"
                  name="shipping"
                  checked={shippingMethod === "express"}
                  onChange={() => setShippingMethod("express")}
                />
                Giao nhanh (1-2 ngày) - 30,000đ
              </label>
            </div>
          </div>

          {/* Payment */}
          <div className="bg-white rounded-2xl shadow p-6 space-y-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-purple-600" />
              Phương thức thanh toán
            </h2>
            <div className="space-y-3">
              <label className="flex items-center gap-3 p-3 border rounded-xl cursor-pointer hover:bg-slate-50">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                />
                Thanh toán khi nhận hàng (COD)
              </label>
              <label className="flex items-center gap-3 p-3 border rounded-xl cursor-pointer hover:bg-slate-50">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === "bank"}
                  onChange={() => setPaymentMethod("bank")}
                />
                Chuyển khoản ngân hàng
              </label>
              <label className="flex items-center gap-3 p-3 border rounded-xl cursor-pointer hover:bg-slate-50">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === "vnpay"}
                  onChange={() => setPaymentMethod("vnpay")}
                />
                Thanh toán qua VNPAY
              </label>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="space-y-6 lg:sticky top-10 h-fit">
          <div className="bg-white rounded-2xl shadow p-6 space-y-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Package className="w-5 h-5 text-orange-600" />
              Tóm tắt đơn hàng
            </h2>

            <div className="space-y-3">
              {cartItems.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-4 border-b pb-3"
                >
                  <img
                    src={item.thumbnail}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium">{item.name}</h4>
                    <p className="text-sm text-gray-500">SL: {item.quantity}</p>
                  </div>
                  <span className="font-semibold text-slate-800">
                    {(item.price * item.quantity).toLocaleString("vi-VN")}đ
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Tạm tính</span>
                <span>{totalPrice.toLocaleString("vi-VN")}đ</span>
              </div>
              <div className="flex justify-between">
                <span>Phí vận chuyển</span>
                <span>{shippingFee.toLocaleString("vi-VN")}đ</span>
              </div>
              <div className="flex justify-between font-bold text-lg text-blue-600">
                <span>Tổng cộng</span>
                <span>
                  {(totalPrice + shippingFee).toLocaleString("vi-VN")}đ
                </span>
              </div>
            </div>
          </div>

          <button
            disabled={loading}
            onClick={handlePlaceOrder}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
          >
            {loading ? "Đang xử lý..." : "Đặt hàng ngay"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
