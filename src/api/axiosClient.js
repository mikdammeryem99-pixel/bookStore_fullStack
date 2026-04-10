import axios from "axios";
import { keycloak } from "../auth/keycloak";

const http = axios.create({
  baseURL: "http://localhost:4003/api",
  headers: {
    "Content-Type": "application/json"
  }
});

http.interceptors.request.use(async (config) => {
  if (keycloak.authenticated) {
    await keycloak.updateToken(30);

    config.headers.Authorization = `Bearer ${keycloak.token}`;
  }

  return config;
});

export default http;
