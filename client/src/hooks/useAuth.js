import { useCallback } from "react";
import { useDispatch } from "react-redux";
import authService from "../services/authService.js";
import { setCredentials, clearCredentials } from "../stores/authSlice.js";
const REACT_DEV = import.meta.env.VITE_REACT_DEV;


const logDev = (data, label = "AuthService") => {
  if (REACT_DEV === "dev") {
    console.log(`[${label}]`, data);
  }
};

const useAuth = () => {

  const dispatch = useDispatch();

  const login = useCallback(async ({email, password, remember}) => {
    const response = await authService.signin(email, password);
    logDev(response, "signin");
    if (response.success) {
      const { user, accessToken } = response.data;
      dispatch(setCredentials({ user, accessToken }));

      if (remember) {
        localStorage.setItem("accessToken", accessToken);
      } else {
        sessionStorage.setItem("accessToken", accessToken);
      }
    }

    return response;
  }, [dispatch]);

  const register = useCallback(async ({ username, email, password }) => {

    return await authService.signup(username, email, password);
  }, []);

  const verify = useCallback(async ({ token }) => {
    return await authService.verify(token);
  }, []);

  const forgot = useCallback(async ({ email }) => {
    return await authService.forgot(email);
  }, []);

  const resendverify = useCallback(async ({  token }) => {
    
    return await authService.resendVerify( token);
  }, []);

  const resendreset = useCallback(async ({  token }) => {
    
    return await authService.resendReset( token);
  }, []);

  const reset = useCallback(async ({ password, token }) => {
    
    return await authService.reset(password, token);
  }, []);

  const authGoogle = useCallback(async ({ idToken }) => {
    const response = await authService.authGoogle(idToken);
    logDev(response, "authGoogle");
    if (response.success) {
      const { user, accessToken } = response.data;
      dispatch(setCredentials({ user, accessToken }));
      localStorage.setItem("accessToken", accessToken);
    }

    return response;
  }, []);

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } finally {
      dispatch(clearCredentials());

      localStorage.clear();
      sessionStorage.clear();
      cookieStore.delete("refreshToken");
    }
  }, [dispatch]);

  return { login, register, verify, forgot, reset, authGoogle, resendverify, resendreset, logout };
};

export default useAuth;
