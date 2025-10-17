// src/services/orderService.js
import axios from "axios";

const API = import.meta.env.VITE_API_BASE_URL;

export const getOrders = async () => {
  const token = localStorage.getItem("token"); // ✅ read from storage
  const res = await axios.get(`${API}/orders`, {
    headers: {
      Authorization: `Bearer ${token}`, // ✅ proper format
    },
  });
  return res;
};
