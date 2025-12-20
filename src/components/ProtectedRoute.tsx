import { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { authService } from "@/services/auth";

interface ProtectedRouteProps {
  children: ReactNode;
}

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  if (!authService.isAuthenticated()) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};