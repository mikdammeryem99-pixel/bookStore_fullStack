import { useEffect, useState, useRef } from "react";
import keycloak from "./keycloak";

export default function KeycloakProvider({ children }) {
  const [ready, setReady] = useState(false);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    keycloak.init({
      onLoad: "login-required",
      pkceMethod: "S256",
      checkLoginIframe: false
    }).then(() => setReady(true));
  }, []);

  if (!ready) return <p>Loading...</p>;

  return children;
}

