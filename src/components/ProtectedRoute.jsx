import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

/**
 * allowedRoles: optional array like ["admin","guide","host"]
 * If not authenticated -> redirect to /login
 * If role not allowed -> redirect to user's role dashboard
 */
export default function ProtectedRoute({ children, allowedRoles }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    if (user.role === "admin") return <Navigate to="/dashboard/admin" replace />;
    if (user.role === "guide") return <Navigate to="/dashboard/guide" replace />;
    if (user.role === "host") return <Navigate to="/dashboard/host" replace />;
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}