import { lazy } from "react";

const Dashboard = lazy(() => import("../pages/admin/Dashboard"));

export const adminRoutes = [{ path: "/admin/dashboard", element: <Dashboard /> }];
