import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth, ROLE_HOME } from "../contexts/AuthContext";

/**
 * Wraps a route and:
 * 1. Redirects to /login if not authenticated
 * 2. Redirects to role home if the role is not allowed for this route
 *
 * Props:
 *   allowedRoles?: string[]  — e.g. ["admin"] or ["admin","staff"]
 *                              omit to allow any authenticated user
 */
export default function ProtectedRoute({ children, allowedRoles }) {
    const { user } = useAuth();
    const location = useLocation();

    if (!user) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to={ROLE_HOME[user.role]} replace />;
    }

    return children;
}
