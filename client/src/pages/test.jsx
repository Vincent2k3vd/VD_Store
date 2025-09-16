import { useState } from "react";
import { useLocation } from "react-router-dom";

export default function CreatePaymentForm() {
  const [bankCode, setBankCode] = useState("");
  const [language, setLanguage] = useState("vn");
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  const { amount, cartItems, orderId } = location.state;
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!amount || Number(amount) <= 0) {
      alert("Số tiền phải lớn hơn 0");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        "http://localhost:2003/api/payment/create_payment_url",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            amount,
            bankCode,
            language,
            orderId,
            cartItems,
          }),
        }
      );
      const data = await res.json();
      console.log(data.data.paymentUrl);
      if (data.data.paymentUrl) {
        window.location.href = data.data.paymentUrl;
      } else {
        alert("Không lấy được URL thanh toán");
      }
    } catch (err) {
      console.error(err);
      alert("Có lỗi xảy ra khi tạo thanh toán");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md space-y-4"
      >
        <h1 className="text-xl font-semibold text-gray-700 text-center">
          Tạo mới đơn hàng
        </h1>

        {/* Nhập số tiền */}
        <div>
          <label className="block text-sm font-medium text-gray-600">
            Số tiền (VNĐ)
          </label>
          <input
            type="number"
            placeholder="Ví dụ: 100000"
            className="mt-1 w-full px-3 py-2 border rounded-lg focus:ring focus:ring-blue-300"
            value={amount}
            readOnly
            required
          />
        </div>

        <div className="">
          <label className="block text-sm font-medium text-gray-600">
            Mã đơn đặt hàng
          </label>
          <input
            type="number"
            className="mt-1 w-full px-3 py-2 border rounded-lg focus:ring focus:ring-blue-300"
            value={orderId}
            readOnly
            required
          />
        </div>

        {/* Chọn phương thức thanh toán */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Chọn phương thức thanh toán
          </label>

          <div className="space-y-2">
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name="bankCode"
                value=""
                checked={bankCode === ""}
                onChange={(e) => setBankCode(e.target.value)}
              />
              <span>Cổng thanh toán VNPAYQR</span>
            </label>

            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name="bankCode"
                value="VNPAYQR"
                checked={bankCode === "VNPAYQR"}
                onChange={(e) => setBankCode(e.target.value)}
              />
              <span>Thanh toán qua ứng dụng hỗ trợ VNPAYQR</span>
            </label>

            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name="bankCode"
                value="VNBANK"
                checked={bankCode === "VNBANK"}
                onChange={(e) => setBankCode(e.target.value)}
              />
              <span>Thanh toán qua ATM - Ngân hàng nội địa</span>
            </label>

            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name="bankCode"
                value="INTCARD"
                checked={bankCode === "INTCARD"}
                onChange={(e) => setBankCode(e.target.value)}
              />
              <span>Thanh toán qua thẻ quốc tế</span>
            </label>
          </div>
        </div>

        {/* Ngôn ngữ */}
        <div>
          <label className="block text-sm font-medium text-gray-600">
            Ngôn ngữ
          </label>
          <select
            className="mt-1 w-full px-3 py-2 border rounded-lg focus:ring focus:ring-blue-300"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="vn">Tiếng Việt</option>
            <option value="en">English</option>
          </select>
        </div>

        {/* Nút submit */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 rounded-lg text-white transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Đang xử lý..." : "Tạo thanh toán"}
        </button>
      </form>
    </div>
  );
}
