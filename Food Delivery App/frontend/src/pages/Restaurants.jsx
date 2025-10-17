import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getAllRestaurants } from "../services/restaurantService";
import RestaurantCard from "../components/RestaurantCard";


export default function Restaurants() {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    getAllRestaurants()
      .then((res) => setRestaurants(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <>
      <Navbar />
      <div style={{ padding: "2rem" }}>
        <h2>Available Restaurants</h2>
        <div style={{ display: "flex", flexWrap: "wrap" }}>
          {restaurants.map((r) => (
            <RestaurantCard key={r._id} restaurant={r} />
          ))}
        </div>
      </div>
    </>
  );
}
