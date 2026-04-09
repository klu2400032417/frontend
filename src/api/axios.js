import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL || "http://localhost:5555";

const API = axios.create({
  baseURL,
});

export default API;