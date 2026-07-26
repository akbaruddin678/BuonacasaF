import { Navigate } from "react-router-dom";
import { useAdminAuth } from "../lib/AdminAuthContext";

export default function ProtectedRoute({ children }) {
  const { isAdmin } = useAdminAuth();

  if (isAdmin === null) {
    return <div className="container page-loading">Loading…</div>;
  }
  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
}
