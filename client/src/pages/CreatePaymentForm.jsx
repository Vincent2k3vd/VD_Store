import { useState } from "react";
import {
  CreditCard,
  Shield,
  Clock,
  CheckCircle,
  ArrowRight,
  Wallet,
  Building2,
  Globe,
} from "lucide-react";
import { useLocation } from "react-router-dom";
import { createPaymentUrl } from "../services/paymentService";

export default function CreatePaymentForm() {
  const location = useLocation();
  const [bankCode, setBankCode] = useState("");
  const [language, setLanguage] = useState("vn");
  const [loading, setLoading] = useState(false);
  const { amount, cartItems, orderId } = location.state;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!amount || Number(amount) <= 0) {
      alert("Số tiền phải lớn hơn 0");
      return;
    }

    setLoading(true);
    try {
      const res = await createPaymentUrl({
        amount,
        bankCode,
        language,
        orderId,
      });

      console.log(res);
      // if (data.data.paymentUrl) {
      //   window.location.href = data.data.paymentUrl;
      // } else {
      //   alert("Không lấy được URL thanh toán");
      // }
    } catch (err) {
      console.error(err);
      alert("Có lỗi xảy ra khi tạo thanh toán");
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);
  };

  const paymentMethods = [
    {
      value: "",
      title: "VNPay Gateway",
      subtitle: "Cổng thanh toán tổng hợp",
      icon: <Wallet className="w-5 h-5" />,
      popular: true,
    },
    {
      value: "COD",
      title: "COD",
      subtitle: "Thanh toán khi nhận hàng",
      icon: <div className="w-5 h-5 border-2 border-current rounded"></div>,
    },
  ];

  return (
    <div className=" bg-gradient-to-br from-blue-50 via-white to-indigo-50 ">
      <div className="max-w-4xl mx-auto py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Thanh toán đơn hàng
          </h1>
          <p className="text-gray-600">
            Hoàn tất thanh toán để xác nhận đơn hàng của bạn
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sticky top-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                Chi tiết đơn hàng
              </h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Mã đơn hàng:</span>
                  <span className="font-mono font-medium text-gray-900">
                    {orderId}
                  </span>
                </div>

                {cartItems.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0"
                  >
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {item.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        Số lượng: {item.quantity}
                      </p>
                    </div>
                    <span className="text-sm font-medium text-gray-900">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-gray-900">
                    Tổng thanh toán:
                  </span>
                  <span className="text-2xl font-bold text-blue-600">
                    {formatCurrency(amount)}
                  </span>
                </div>
              </div>

              {/* Security badges */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-center justify-center space-x-4 text-xs text-gray-500">
                  <div className="flex items-center">
                    <Shield className="w-4 h-4 mr-1 text-green-500" />
                    SSL Secured
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1 text-blue-500" />
                    24/7 Support
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
              {/* Payment Methods */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">
                  Chọn phương thức thanh toán
                </h3>

                <div className="grid gap-4">
                  {paymentMethods.map((method) => (
                    <label
                      key={method.value}
                      className={`relative flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 hover:shadow-md ${
                        bankCode === method.value
                          ? "border-blue-500 bg-blue-50 shadow-md"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="bankCode"
                        value={method.value}
                        checked={bankCode === method.value}
                        onChange={(e) => setBankCode(e.target.value)}
                        className="sr-only"
                      />

                      {method.popular && (
                        <div className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                          Phổ biến
                        </div>
                      )}

                      <div
                        className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center mr-4 ${
                          bankCode === method.value
                            ? "bg-blue-500 text-white"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {method.icon}
                      </div>

                      <div className="flex-1">
                        <div className="font-medium text-gray-900">
                          {method.title}
                        </div>
                        <div className="text-sm text-gray-500">
                          {method.subtitle}
                        </div>
                      </div>

                      <div
                        className={`w-5 h-5 rounded-full border-2 flex-shrink-0 ${
                          bankCode === method.value
                            ? "border-blue-500 bg-blue-500"
                            : "border-gray-300"
                        }`}
                      >
                        {bankCode === method.value && (
                          <div className="w-full h-full rounded-full bg-white m-0.5"></div>
                        )}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Language Selection */}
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

              {/* Submit Button */}
              <button
                type="button"
                disabled={loading}
                onClick={handleSubmit}
                className={`w-full py-4 px-6 rounded-xl font-semibold text-white transition-all duration-200 flex items-center justify-center space-x-2 ${
                  loading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
                }`}
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Đang xử lý...</span>
                  </>
                ) : (
                  <>
                    <span>Thanh toán ngay</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>

              {/* Terms */}
              <p className="text-xs text-gray-500 text-center mt-4 leading-relaxed">
                Bằng việc nhấn "Thanh toán ngay", bạn đồng ý với{" "}
                <a href="#" className="text-blue-600 hover:underline">
                  Điều khoản sử dụng
                </a>{" "}
                và{" "}
                <a href="#" className="text-blue-600 hover:underline">
                  Chính sách bảo mật
                </a>{" "}
                của chúng tôi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
