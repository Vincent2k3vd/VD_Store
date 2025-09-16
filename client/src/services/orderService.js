import axiosInstance from "../utils/axiosInstance";

// Tạo sản phẩm mới
export const createOrder = async (productData) => {
  const response = await axiosInstance.post("/order", productData);
  return response.data;
};