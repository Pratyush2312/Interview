import { createBrowserRouter, RouterProvider } from "react-router";
import Register from "../features/auth/ui/pages/Register.js";
import Login from "../features/auth/ui/pages/Login.js";
import Dashboard from "../features/dashboard/ui/Dashboard.js";
import ProtectedRoute from "./ProtectedRoute.js";
import PublicRoute from "./PublicRoute.js";
import MainLayout from "./../app/layouts/MainLayout";
import Interview from "../features/interview/ui/Interview.js";
import LiveInterview from "../features/interview/ui/LiveInterview.js";
import { handleMeThunk } from "../features/auth/state/auth.action.js";
import { useEffect } from "react";
import { useAppDispatch } from "../app/hooks.js";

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
      {
        path: "interview/:interviewId",
        element: <LiveInterview />,
      },
    ],
  },
]);
const AppRoutes = () => {
    const dispatch = useAppDispatch();

    useEffect(() => {
      dispatch(handleMeThunk());
    }, [dispatch]);
  return <RouterProvider router={router} />;
};

export default AppRoutes;
