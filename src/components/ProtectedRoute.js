import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const loggedInUser = localStorage.getItem("loggedInUser");

  // If no user found in localStorage → redirect to Login
  if (!loggedInUser) {
    return <Navigate to="/login" replace />;
  }

  // Else → allow access
  return children;
}

export default ProtectedRoute;
