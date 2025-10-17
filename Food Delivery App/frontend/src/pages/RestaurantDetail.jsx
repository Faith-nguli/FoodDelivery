// src/pages/RestaurantDetail.jsx
import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import { CartContext } from "../context/CartContext";

export default function RestaurantDetail() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/restaurants/${id}`)
      .then((res) => setRestaurant(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!restaurant) return <p className="p-6">Loading...</p>;

  return (
    <>
      <Navbar />
      <div className="p-6">
        <img
          src={restaurant.image || "/default-restaurant.png"}
          alt={restaurant.name}
          className="rounded-xl w-full h-64 object-cover mb-4"
        />
        <h1 className="text-2xl font-bold">{restaurant.name}</h1>
        <p className="text-gray-700 mb-2">{restaurant.location}</p>
        <p className="text-gray-700 mb-4">{restaurant.description}</p>

        {restaurant.specialOffers?.length > 0 && (
          <div className="mb-4">
            <h3 className="font-semibold text-lg text-green-600">
              🔥 Special Offers:
            </h3>
            <ul className="list-disc ml-6">
              {restaurant.specialOffers.map((offer, i) => (
                <li key={i}>{offer}</li>
              ))}
            </ul>
          </div>
        )}

        <h2 className="text-xl font-semibold mt-6 mb-2">Menu</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {restaurant.menu?.length > 0 ? (
            restaurant.menu.map((item, i) => (
              <div
                key={i}
                className="border rounded-lg p-4 shadow-sm hover:shadow-md transition"
              >
                <img
                  src={item.image || "/default-food.png"}
                  alt={item.name}
                  className="rounded-md w-full h-32 object-cover"
                />
                <h3 className="text-lg font-semibold mt-2">{item.name}</h3>
                <p className="text-gray-600">{item.description}</p>
                <p className="text-green-700 font-bold mt-1">
                  Ksh {item.price}
                </p>
                {item.isSpecial && (
                  <p className="text-red-500 font-medium mt-1">
                    🔥 Special Offer
                  </p>
                )}
                <button
                  onClick={() => addToCart(item)}
                  className="mt-2 bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                >
                  Add to Cart
                </button>
              </div>
            ))
          ) : (
            <p>No menu items yet.</p>
          )}
        </div>
      </div>
    </>
  );
}
