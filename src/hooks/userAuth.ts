import { useKeycloak } from "@react-keycloak/web";

export const useAuth = () => {
  const { keycloak, initialized } = useKeycloak();
  return {
    keycloak,
    initialized,
    isAuthenticated: initialized && keycloak.authenticated,
  };
};
