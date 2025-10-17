import axios from "axios";

const API_URL = "http://localhost:5000/api"; // correct

export const getAllRestaurants = async () => {
  return await axios.get(`${API_URL}/restaurants`); // ✅ fixed
};
