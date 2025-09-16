import axiosInstance from '../utils/axiosInstance';

/**
 * 1️⃣ Tạo URL thanh toán VNPay
 * @param {Object} data - { orderId, amount, bankCode, language }
 * @returns {Promise<Object>} - { paymentUrl }
 */
export const createPaymentUrl = async (data) => {
  console.log(data);
  const response = await axiosInstance.post('/payment/create_payment_url', data);
  return response.data;
};

// /**
//  * 2️⃣ Lấy kết quả trả về từ VNPay (Return URL)
//  * @param {Object} params - query params từ VNPay
//  * @returns {Promise<Object>} - { message, orderId, transactionNo }
//  */
// export const getReturnPayment = async (params) => {
//   console.log("Params gửi lên vnpayReturn:", params);
//   const response = await axiosInstance.get('/payment/vnpay_return', { params });
//   return response.data;
// };
