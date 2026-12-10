import { useAppSelector } from "../app/hooks";
import { Navigate, Outlet } from "react-router";

const PublicRoute = () => {
  const { isAuthenticated, accessToken } = useAppSelector(
    (state) => state.auth,
  );
  if (isAuthenticated && accessToken) {
    return <Navigate to={"/dashboard"} replace/>;
  }
  return <Outlet />;
};

export default PublicRoute;
