import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const dashboardPath = user
    ? user.role === "admin"
      ? "/dashboard/admin"
      : user.role === "guide"
      ? "/dashboard/guide"
      : user.role === "host"
      ? "/dashboard/host"
      : "/dashboard"
    : "/dashboard";

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <header>
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <Link to="/" style={{ fontWeight: 700, fontSize: 18, color: "#2563eb" }}>
          Travel Mate
        </Link>
        <nav style={{ display: "flex", gap: "0.75rem" }}>
          <Link to="/homestays">Homestays</Link>
          <Link to="/attractions">Attractions</Link>
        </nav>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        {user ? (
          <>
            <span style={{ color: "#334155" }}>Hi, {user.name.split(" ")[0]}</span>
            <Link to={dashboardPath}>Dashboard</Link>
            <button
              onClick={handleLogout}
              style={{
                background: "transparent",
                border: "1px solid #e2e8f0",
                padding: "6px 10px",
                borderRadius: 8,
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link
              to="/register"
              style={{
                border: "1px solid #e2e8f0",
                padding: "6px 10px",
                borderRadius: 8,
              }}
            >
              Register
            </Link>
          </>
        )}
      </div>
    </header>
  );
}