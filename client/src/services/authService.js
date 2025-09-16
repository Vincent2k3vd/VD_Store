// services/authService.js
import axios from "axios";
import handleError from "../utils/handleEror";

const API_URL = import.meta.env.VITE_API_URL;
const REACT_DEV = import.meta.env.VITE_REACT_DEV;

const axiosInstance = axios.create({
  baseURL: API_URL + "auth/",
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});

// Log ra console khi dev
const logDev = (data, label = "AuthService") => {
  if (REACT_DEV === "dev") {
    console.log(`[${label}]`, data);
  }
};

// Helper xử lý lỗi chung
const handleCatch = (error) => {
  const message = handleError(error);
  return Promise.reject(message);
};

const authService = {
  signin: async (email, password) => {
    try {
      const { data } = await axiosInstance.post("signin", { email, password });
      logDev(data, "signin");
      return data;
    } catch (error) {
      return handleCatch(error);
    }
  },

  signup: async (username, email, password) => {
    try {
      const { data } = await axiosInstance.post("signup", { username, email, password });
      logDev(data, "signup");
      return data;
    } catch (error) {
      logDev(error, "signin");
      return handleCatch(error);
    }
  },

  verify: async (token) => {
    try {
      const { data } = await axiosInstance.get(`verify/${token}`);
      logDev(data, "verify");
      return data;
    } catch (error) {
      logDev(error, "verify");
      return handleCatch(error);
    }
  },

  forgot: async (email) => {
    try {
      const { data } = await axiosInstance.post("forgot", { email });
      logDev(data, "forgot");
      return data;
    } catch (error) {
      logDev(error, "forgot");
      return handleCatch(error);
    }
  },

  reset: async (password, token) => {
    try {
      const { data } = await axiosInstance.post(`reset/${token}`, { password });
      logDev(data, "reset");
      return data;
    } catch (error) {
      logDev(error, "reset");
      return handleCatch(error);
    }
  },

  resendVerify: async (token) => {
    try {
      const { data } = await axiosInstance.post(`resendverify/${token}`);
      logDev(data, "resendVerify");
      return data;
    } catch (error) {
      logDev(error, "resendVerify");
      return handleCatch(error);
    }
  },

  resendReset: async (token) => {
    try {
      const { data } = await axiosInstance.post(`resendreset/${token}`);
      logDev(data, "resendReset");
      return data;
    } catch (error) {
      logDev(error, "resendReset");
      return handleCatch(error);
    }
  },

  authGoogle: async (idToken) => {
    try {
      const { data } = await axiosInstance.post("google", { id_token: idToken });
      logDev(data, "authGoogle");
      return data;
    } catch (error) {
      logDev(error, "authGoogle");
      return handleCatch(error);
    }
  },

  refreshToken: async () => {
    try {
      const response = await axiosInstance.get("refreshtoken");
      logDev(response.data, "refreshToken");
      return response.data;
    } catch (error) {
      logDev(error, "refreshToken");
      return handleCatch(error);
    }
  },

  logout: async () => {
    try {
      const { data } = await axiosInstance.post("logout");
      logDev(data, "logout");
      return data;
    } catch (error) {
      logDev(error, "logout");
      return handleCatch(error);
    }
  },
};

export default authService;
