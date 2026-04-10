import { createRemoteJWKSet, jwtVerify } from "jose";

const KEYCLOAK_URL = "http://localhost:8085";
const REALM = "bookstore_realm";

const jwks = createRemoteJWKSet(
  new URL(`${KEYCLOAK_URL}/realms/${REALM}/protocol/openid-connect/certs`)
);

export async function requireKeycloakAuth(req, res, next) {
  try {
    const auth = req.headers.authorization;

    if (!auth) {
      return res.status(401).json({ message: "Missing token" });
    }

    const token = auth.split(" ")[1];

    const { payload } = await jwtVerify(token, jwks, {
      issuer: `${KEYCLOAK_URL}/realms/${REALM}`
    });

    req.user = payload;

    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}