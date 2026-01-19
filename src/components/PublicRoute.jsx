import { Navigate } from "react-router-dom";

const PublicRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  // If user is already logged in → don't show Login/Register
  if (token) {
    return <Navigate to="/" replace />;
  }

  // If not logged in → allow access
  return children;
};

export default PublicRoute;
