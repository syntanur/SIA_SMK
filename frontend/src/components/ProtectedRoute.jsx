import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function ProtectedRoute({ children, allowedRoles }) {

  const { user } = useAuth();

  // Jika belum login
  if (!user) {
    return <Navigate to="/login" />;
  }

  // Jika role tidak sesuai
  if (!allowedRoles.includes(user.role_id)) {
    return <Navigate to="/login" />;
  }

  // Jika sesuai
  return children;
}

export default ProtectedRoute;