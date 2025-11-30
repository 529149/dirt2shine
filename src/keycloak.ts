import Keycloak from "keycloak-js";

const keycloak = new Keycloak({
  url: "http://localhost:8080/",
  realm: "dirt2shine",
  clientId: "dirt2shine",
});

export default keycloak;
