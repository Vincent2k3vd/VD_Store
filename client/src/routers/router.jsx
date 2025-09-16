import { createBrowserRouter } from "react-router-dom";
import { lazy } from "react";

import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";

import PrivateRoute from "../components/routers/PrivateRouter";
import AdminRoute from "../components/routers/AdminRouter";

import { publicRoutes } from "./PublicRouter";
import { privateRoutes } from "./PriviteRouter";
import { adminRoutes } from "./AdminRouter";

const SignIn = lazy(() => import("../pages/auth/LoginPage"));
const SignUp = lazy(() => import("../pages/auth/RegisterPage"));
const ForgotPassword = lazy(() => import("../pages/auth/ForgotPasswordPage"));
const ResetPassword = lazy(() => import("../pages/auth/ResetPasswordPage"));
const VerifyEmail = lazy(() => import("../pages/auth/EmailVerificationPage"));
const NotFound = lazy(() => import("../pages/NotFound"));

const routers = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      ...publicRoutes,
      {
        element: <PrivateRoute />,
        children: [...privateRoutes],
      },
    ],
  },
  {
    path: "/admin",
    children: [
      {
        element: <AdminRoute />,
        children: [...adminRoutes],
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      { path: "signin", element: <SignIn /> },
      { path: "signup", element: <SignUp /> },
      { path: "forgotpassword", element: <ForgotPassword /> },
      { path: "resetpassword", element: <ResetPassword /> },
      { path: "verifyemail", element: <VerifyEmail /> },
    ],
  },
  { path: "*", element: <NotFound /> },
]);

export default routers;
