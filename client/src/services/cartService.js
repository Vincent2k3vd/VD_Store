import axiosInstance from "../utils/axiosInstance";

// Lấy danh sách sản phẩm (có phân trang + filter)
export const getProducts = async (params = {}) => {
  const response = await axiosInstance.get("/products/", { params });
  return response.data;
};

// Lấy chi tiết sản phẩm theo ID
export const getProductById = async (id) => {
  const response = await axiosInstance.get(`/products/${id}`);
  return response.data;
};

// Tạo sản phẩm mới
export const createCart= async (productData) => {
  const response = await axiosInstance.post("/cart/", productData);
  return response.data;
};