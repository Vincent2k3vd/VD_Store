import { useLocation, Link } from "react-router-dom";
import { getIpnPayment } from "../services/paymentService";
import { toast } from "react-toastify";
import { useEffect } from "react";

const PaymentResult = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);

  const responseCode = queryParams.get("vnp_ResponseCode");
  const orderId = queryParams.get("vnp_TxnRef");
  const amount = queryParams.get("vnp_Amount");
  const bank = queryParams.get("vnp_BankCode");
  const transactionNo = queryParams.get("vnp_TransactionNo");
  const payDate = queryParams.get("vnp_PayDate");

  const isSuccess = responseCode === "00";
  const fetch = async () => {
    try {
      const res = await getIpnPayment(
        Object.fromEntries(queryParams.entries())
      );
      console.log("Return Payment:", res);
      toast.success("Thanh toán thành công!");
    } catch (error) {
      console.error(error);
      toast.error("Lỗi khi gọi API vnpay_return");
    }
  };

  useEffect(() => {
    const called = sessionStorage.getItem("calledReturnAPI");
    if (!called) {
      fetch();
      sessionStorage.setItem("calledReturnAPI", "true");
    }
  }, [location.search]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md text-center">
        {isSuccess ? (
          <h1 className="text-2xl font-bold text-green-600 mb-4">
            🎉 Thanh toán thành công!
          </h1>
        ) : (
          <h1 className="text-2xl font-bold text-red-600 mb-4">
            ❌ Thanh toán thất bại
          </h1>
        )}

        <div className="text-left mt-4 space-y-2 text-gray-700">
          <p>
            <b>Mã đơn hàng:</b> {orderId}
          </p>
          <p>
            <b>Số tiền:</b> {(Number(amount) / 100).toLocaleString("vi-VN")} VND
          </p>
          <p>
            <b>Ngân hàng:</b> {bank}
          </p>
          <p>
            <b>Mã giao dịch:</b> {transactionNo}
          </p>
          <p>
            <b>Ngày thanh toán:</b> {payDate}
          </p>
        </div>

        <div className="mt-6">
          <Link
            to="/"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
          >
            Về trang chủ
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PaymentResult;
