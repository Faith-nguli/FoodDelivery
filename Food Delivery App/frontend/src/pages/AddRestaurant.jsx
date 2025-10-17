import React, { useState } from "react";

export default function AddRestaurant() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    image: "",
    location: "",
    phone: "",
    specialOffers: "",
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        specialOffers: form.specialOffers ? form.specialOffers.split(",") : [],
        menu: [],
      };

      const res = await fetch("http://localhost:5000/api/restaurants", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok) {
        alert("✅ Restaurant added successfully!");
        setForm({ name: "", description: "", image: "", location: "", phone: "", specialOffers: "" });
      } else {
        alert("Error: " + data.message);
      }
    } catch (error) {
      console.error("Error adding restaurant:", error);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-4">➕ Add New Restaurant</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        {["name", "description", "image", "location", "phone", "specialOffers"].map((field) => (
          <input
            key={field}
            name={field}
            placeholder={field === "specialOffers" ? "Special Offers (comma separated)" : field.charAt(0).toUpperCase() + field.slice(1)}
            value={form[field]}
            onChange={handleChange}
            required={field === "name"}
            className="w-full border p-2 rounded"
          />
        ))}
        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded w-full"
        >
          Save Restaurant
        </button>
      </form>
    </div>
  );
}
