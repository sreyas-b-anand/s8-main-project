import axios from "axios";

const configuredBaseURL =
  process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_API_BASE_URL;
const baseURL = (
  configuredBaseURL || "http://localhost:8000"
).replace(/\/+$/, "");

const apiClient = axios.create({
  baseURL,
  timeout: 10000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

export default apiClient;
