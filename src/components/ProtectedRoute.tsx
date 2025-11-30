// src/components/PrivateRoute.tsx
import React from "react";
import { useKeycloak } from "@react-keycloak/web";

interface PrivateRouteProps {
  children: React.ReactNode;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
  const { keycloak, initialized } = useKeycloak();

  // Wait for Keycloak to initialize
  if (!initialized) {
    return <div style={{ padding: 20 }}>Loading authentication...</div>;
  }

  // If not authenticated, trigger login
  if (!keycloak.authenticated) {
    keycloak.login();
    return <div style={{ padding: 20 }}>Redirecting to login...</div>;
  }

  // User is authenticated, render children
  return <>{children}</>;
};

export default PrivateRoute;
