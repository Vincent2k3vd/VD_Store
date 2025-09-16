import { Outlet } from "react-router-dom";
import Header from "../components/common/Header";

const AuthLayout = () => {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
};

export default AuthLayout;
