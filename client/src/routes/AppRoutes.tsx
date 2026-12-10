import { createBrowserRouter, RouterProvider } from "react-router";
import Register from "../features/auth/ui/pages/Register.js";
import Login from "../features/auth/ui/pages/Login.js";
import Dashboard from "../features/dashboard/ui/Dashboard.js";
import ProtectedRoute from "./ProtectedRoute.js";
import PublicRoute from "./PublicRoute.js";
import MainLayout from "./../app/layouts/MainLayout";
import Interview from "../features/interview/ui/Interview.js";

const AppRoutes = () => {
  const router = createBrowserRouter([
    {
      path: "/auth",
      element: <PublicRoute />,
      children: [
        {
          path: "login",
          element: <Login />,
        },
        {
          path: "register",
          element: <Register />,
        },
      ],
    },
    {
      path: "/",
      element: <ProtectedRoute />,
      children: [
        {
          path: "",
          element: <MainLayout />,
          children: [
            {
              path: "dashboard",
              element: <Dashboard />,
            },
            {
              path: "interview",
              element: <Interview />,
            },
          ],
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default AppRoutes;
