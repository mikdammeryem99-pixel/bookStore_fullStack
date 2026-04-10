import Keycloak from "keycloak-js";

export const keycloak = new Keycloak({
  url: "http://localhost:8085",
  realm: "bookstore_realm",
  clientId: "ecommerce-frontend"
});

export default keycloak;
