import React from "react";
import { Link } from "react-router-dom";

export default function RestaurantCard({ restaurant }) {
  return (
    <Link to={`/restaurants/${restaurant._id}`}>
      <div className="border rounded-xl shadow p-4 hover:shadow-lg transition w-64 m-2">
        <img
          src={restaurant.image || "/default-restaurant.png"}
          alt={restaurant.name}
          className="rounded-md w-full h-40 object-cover"
        />
        <h2 className="text-xl font-semibold mt-2">{restaurant.name}</h2>
        <p className="text-gray-600">{restaurant.location}</p>
        {restaurant.specialOffers?.length > 0 && (
          <p className="text-green-600 mt-2">
            🔥 {restaurant.specialOffers.join(", ")}
          </p>
        )}
      </div>
    </Link>
  );
}
