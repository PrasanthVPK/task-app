// components/ProtectedRoute.tsx
import React from "react";
import { Navigate } from "react-router-dom";
import { isLoggedIn } from "../utils/auth"; // adjust path

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return isLoggedIn() ? <>{children}</> : <Navigate to="/" />;
};

export default ProtectedRoute;
