
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
    // Check whether an admin JWT token exists.
    const adminToken = sessionStorage.getItem("adminToken");

    if (!adminToken) {
        return <Navigate to="/admin/login" replace />;
    }

    return children;
}
