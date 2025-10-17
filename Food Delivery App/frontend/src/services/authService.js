// src/services/authService.js
import axios from "axios";

const API = import.meta.env.VITE_API_BASE_URL;

// 🧩 Register
export const registerUser = async (formData) => {
  const res = await axios.post(`${API}/auth/register`, formData);

  if (res.data.token) {
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));
  }

  // ✅ Return only user object
  return res.data.user;
};

// 🧩 Login
export const loginUser = async (formData) => {
  const res = await axios.post(`${API}/auth/login`, formData);

  if (res.data.token) {
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));
  }

  // ✅ Return only user object
  return res.data.user;
};
