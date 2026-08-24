import { Navigate, useLocation } from "react-router-dom";

export default function ProtectedRoute({ children, user }) {
  const location = useLocation();

  if (!user) {
    // Redirect the user to /login page, saving the route they attempted to access
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
