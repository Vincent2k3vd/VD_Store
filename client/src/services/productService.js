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
export const createProduct = async (productData) => {
  const response = await axiosInstance.post("/products", productData);
  return response.data;
};

// Cập nhật sản phẩm
export const updateProduct = async (id, productData) => {
  const response = await axiosInstance.put(`/products/${id}`, productData);
  return response.data;
};

// Xóa sản phẩm
export const deleteProduct = async (id) => {
  const response = await axiosInstance.delete(`/products/${id}`);
  return response.data;
};

// Lấy sản phẩm mới
export const getNewProducts = async (params = {}) => {
  const response = await axiosInstance.get("/products/new", { params });
  return response.data;
};

// Cập nhật trạng thái sản phẩm
export const updateProductStatus = async (id, status) => {
  const response = await axiosInstance.patch(`/products/${id}/status`, { status });
  return response.data;
};

// Cập nhật tồn kho
export const updateProductStock = async (id, quantity) => {
  const response = await axiosInstance.patch(`/products/${id}/stock`, { quantity });
  return response.data;
};
