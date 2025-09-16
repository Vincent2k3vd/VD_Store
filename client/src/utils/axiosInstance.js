import axios from "axios";
import {store} from "../stores/index";
import { updateToken, clearCredentials } from "../stores/authSlice";

// Tạo instance mặc định
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});

// Request interceptor → gắn accessToken vào header
axiosInstance.interceptors.request.use(
  (config) => {
    const state = store.getState();
    const token = state.auth.accessToken;

    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor → xử lý 401/403
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Nếu token hết hạn và chưa thử refresh
    if ((error.response?.status === 401 || error.response?.status === 403) && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        // gọi API refresh token
        const res = await axiosInstance.post("/auth/refreshToken");

        // lấy token mới từ backend
        const newAccessToken = res.data.data.accessToken;

        // cập nhật vào redux
        store.dispatch(updateToken({ accessToken: newAccessToken }));

        // gắn lại token vào header request cũ
        originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;

        // gọi lại request cũ
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        // refresh cũng fail → logout
        store.dispatch(clearCredentials());
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
