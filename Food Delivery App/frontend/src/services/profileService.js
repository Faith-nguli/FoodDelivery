import axios from "axios";

const API = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

// Get current user's profile
export const getUserProfile = () => {
  const token = localStorage.getItem("token");
  return axios.get(`${API}/api/auth/profile`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

// Update user profile (including image)
export const updateUserProfile = (form, image) => {
  const token = localStorage.getItem("token");
  const formData = new FormData();
  formData.append("name", form.name);
  formData.append("email", form.email);
  if (image) formData.append("image", image);

  return axios.put(`${API}/api/auth/profile`, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  });
};
