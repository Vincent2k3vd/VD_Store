import axiosInstance from "../utils/axiosInstance";

// Lấy profile user hiện tại
export const getProfile = async () => {
  const response = await axiosInstance.get("/user/me");
  return response.data;
};

// Lấy danh sách user (admin)
export const getAllUsers = async (params = {}) => {
  const response = await axiosInstance.get("/user", { params });
  return response.data;
};

// Tạo user mới (admin)
export const createUser = async (userData) => {
  const response = await axiosInstance.post("/user", userData);
  return response.data;
};

// Cập nhật role user theo ID (admin)
export const updateRoleUser = async (id, roleData) => {
  const response = await axiosInstance.patch(`/user/${id}/role`, roleData);
  return response.data;
};

// Xóa user theo ID (admin)
export const deleteUser = async (id) => {
  const response = await axiosInstance.delete(`/user/${id}`);
  return response.data;
};

// Cập nhật profile cá nhân
export const updateProfile = async (profileData) => {
  const response = await axiosInstance.patch("/user/me", profileData);
  return response.data;
};

// Upload avatar
export const updateAvatarUser = async (file) => {
  const formData = new FormData();
  formData.append("avatar", file);

  const response = await axiosInstance.patch("/user/me/avatar", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};
