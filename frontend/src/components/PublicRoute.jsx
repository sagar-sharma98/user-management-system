import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import LoadingView from "./LoadingView";

const PublicRoute = ({ children }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingView text="Opening page..." />;
  }

  if (user) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PublicRoute;
