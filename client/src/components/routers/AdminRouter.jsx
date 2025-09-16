import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

const AdminRouter = () => {
  const { user } = useSelector((state) => state.auth);
  if (!user) return <Navigate to="/auth/signin" />;
  if (user.role_id !== 2 && user.role !== 3) return <Navigate to="/" />;
  return <Outlet />;
};

export default AdminRouter;
