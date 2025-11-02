// src/utils/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // backend base
  timeout: 10000,
});

export default api;
