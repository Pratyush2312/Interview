import { useAppSelector } from "../app/hooks";
import { Navigate, Outlet } from "react-router";

const ProtectedRoute = () => {
  const { isAuthenticated, accessToken, isInitializing } = useAppSelector(
    (state) => state.auth,
  );

  if (isInitializing) {
    return <div>Restoring session...</div>;
  }

  if (!isAuthenticated || !accessToken) {
    return <Navigate to="/auth/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
