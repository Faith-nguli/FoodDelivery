const express = require("express");
const router = express.Router();
const Restaurant = require("../models/Restaurant");

// ✅ Get all restaurants
router.get("/", async (req, res) => {
  try {
    const restaurants = await Restaurant.find();
    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✅ Get one restaurant by ID
router.get("/:id", async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    if (!restaurant) return res.status(404).json({ message: "Restaurant not found" });
    res.json(restaurant); // ✅ return directly
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const { search, cuisine, minRating, maxDelivery, priceRange } = req.query;
    const filter = {};

    if (search) {
      filter.name = { $regex: search, $options: "i" }; // case-insensitive search
    }
    if (cuisine) {
      filter.cuisine = cuisine;
    }
    if (minRating) {
      filter.rating = { $gte: Number(minRating) };
    }
    if (maxDelivery) {
      filter.deliveryTime = { $lte: Number(maxDelivery) };
    }
    if (priceRange) {
      filter.priceRange = priceRange;
    }

    const restaurants = await Restaurant.find(filter).sort({ rating: -1 });
    res.json(restaurants);
  } catch (err) {
    console.error("Restaurant fetch error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});


// ✅ Add a restaurant
router.post("/", async (req, res) => {
  try {
    const { name, description, image, location, phone, menu, specialOffers } = req.body;
    const restaurant = new Restaurant({ name, description, image, location, phone, menu, specialOffers });
    await restaurant.save();
    res.status(201).json(restaurant);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
