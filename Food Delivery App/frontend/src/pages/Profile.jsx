// src/pages/Profile.jsx
import React, { useContext, useState, useEffect } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

export default function Profile() {
  const { user, setUser } = useContext(AuthContext);
  const [form, setForm] = useState({
    name: "",
    email: "",
    profileImage: "",
  });
  const [previewImage, setPreviewImage] = useState("");
  const [message, setMessage] = useState("");

  const API_BASE = "http://localhost:5000";

  // ✅ Load user info into form and show saved image
  useEffect(() => {
    if (user) {
      const imageUrl = user.profileImage
        ? `${API_BASE}/uploads/${user.profileImage}`
        : "/avatar.png"; // skull-like or blank avatar from /public folder

      setForm({
        name: user.name || "",
        email: user.email || "",
        profileImage: user.profileImage || "",
      });
      setPreviewImage(imageUrl);
    }
  }, [user]);

  // ✅ Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Handle image selection & preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreviewImage(URL.createObjectURL(file)); // instant preview
      setForm({ ...form, profileImage: file });
    }
  };

  // ✅ Handle save/update
  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");

      // Make sure we send correct form fields
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("email", form.email);
      if (form.profileImage instanceof File) {
        formData.append("profileImage", form.profileImage);
      }

      const res = await axios.put(`${API_BASE}/api/auth/profile`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      // ✅ Update both state and localStorage
      setUser(res.data);
      localStorage.setItem("user", JSON.stringify(res.data));

      // ✅ Update preview image
      const newImageUrl = res.data.profileImage
        ? `${API_BASE}/uploads/${res.data.profileImage}`
        : "/avatar.png";
      setPreviewImage(newImageUrl);

      setMessage("✅ Profile updated successfully!");
    } catch (err) {
      console.error("Profile update error:", err);
      setMessage("❌ Failed to update profile.");
    }
  };

  return (
    <div className="flex flex-col items-center mt-10 p-6">
      <h2 className="text-2xl font-bold mb-4">My Profile</h2>

      <div className="bg-white shadow-md rounded-2xl p-6 w-full max-w-md">
        <div className="flex flex-col items-center mb-6">
          <img
            src={previewImage || "/avatar.png"}
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover border"
          />

          <label className="mt-3 cursor-pointer bg-blue-500 text-white px-4 py-1 rounded-lg">
            Upload
            <input type="file" className="hidden" onChange={handleImageChange} />
          </label>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-gray-600">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="border w-full p-2 rounded-md"
            />
          </div>

          <div>
            <label className="block text-gray-600">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="border w-full p-2 rounded-md"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600"
          >
            Save Changes
          </button>
        </form>

        {message && <p className="text-center mt-4 text-sm">{message}</p>}
      </div>
    </div>
  );
}
