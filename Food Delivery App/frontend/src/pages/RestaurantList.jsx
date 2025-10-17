import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE_URL;

export default function RestaurantList() {
  const [restaurants, setRestaurants] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    cuisine: "",
    minRating: "",
    maxDelivery: "",
    priceRange: "",
  });

  const fetchRestaurants = async () => {
    try {
      const params = new URLSearchParams(filters);
      const { data } = await axios.get(`${API_BASE}/restaurants?${params.toString()}`);
      setRestaurants(data);
    } catch (err) {
      console.error("Error fetching restaurants:", err);
    }
  };

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchRestaurants();
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Find Restaurants 🍽️</h2>

      {/* Filters */}
      <form onSubmit={handleSearch} className="flex flex-wrap gap-3 mb-6">
        <input
          name="search"
          placeholder="Search by name..."
          value={filters.search}
          onChange={handleFilterChange}
          className="border p-2 rounded-md"
        />

        <select name="cuisine" onChange={handleFilterChange} className="border p-2 rounded-md">
          <option value="">All Cuisines</option>
          <option value="Italian">Italian</option>
          <option value="Chinese">Chinese</option>
          <option value="Indian">Indian</option>
          <option value="Kenyan">Kenyan</option>
        </select>

        <select name="minRating" onChange={handleFilterChange} className="border p-2 rounded-md">
          <option value="">Min Rating</option>
          <option value="3">3+</option>
          <option value="4">4+</option>
          <option value="5">5</option>
        </select>

        <select name="maxDelivery" onChange={handleFilterChange} className="border p-2 rounded-md">
          <option value="">Max Delivery Time</option>
          <option value="20">20 min</option>
          <option value="30">30 min</option>
          <option value="45">45 min</option>
        </select>

        <select name="priceRange" onChange={handleFilterChange} className="border p-2 rounded-md">
          <option value="">Price</option>
          <option value="$">$ (Cheap)</option>
          <option value="$$">$$ (Medium)</option>
          <option value="$$$">$$$ (Expensive)</option>
        </select>

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
        >
          Apply Filters
        </button>
      </form>

      {/* Restaurant Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {restaurants.length === 0 ? (
          <p>No restaurants found.</p>
        ) : (
          restaurants.map((r) => (
            <div key={r._id} className="bg-white p-4 rounded-lg shadow-md">
              <img
                src={r.image ? `${API_BASE}/uploads/${r.image}` : "/placeholder.jpg"}
                alt={r.name}
                className="w-full h-40 object-cover rounded-lg mb-3"
              />
              <h3 className="text-lg font-semibold">{r.name}</h3>
              <p className="text-gray-600">{r.cuisine}</p>
              <p className="text-yellow-500">⭐ {r.rating}</p>
              <p>⏱️ {r.deliveryTime} mins</p>
              <p className="text-green-600 font-medium">{r.priceRange}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
