import { lazy } from "react";

const NotFound = lazy(() => import("../pages/NotFound"));
const Profile = lazy(() => import("../pages/profile/ProfilePage"));
const Checkout = lazy(() => import("../pages/CheckoutPage"));
const CreatePaymentForm = lazy(() => import("../pages/CreatePaymentForm"));
const PaymentResult = lazy(() => import("../pages/PaymentResult"));
const OrderSuccess = lazy(() => import("../pages/OrderSuccessPage"));

export const privateRoutes = [
  { path: "404", element: <NotFound /> },
  { path: "profile", element: <Profile /> },
  { path: "checkout", element: <Checkout /> },
  { path: "createpayment", element: <CreatePaymentForm /> },
  { path: "order/vnpay_return", element: <PaymentResult /> },
  { path: "ordersuccess", element: <OrderSuccess /> },
];
