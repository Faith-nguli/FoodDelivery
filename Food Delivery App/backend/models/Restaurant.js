const mongoose = require("mongoose");

const RestaurantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  cuisine: { type: String, required: true }, // e.g., "Italian", "Chinese"
  rating: { type: Number, default: 0 }, // 1 to 5 stars
  deliveryTime: { type: Number, required: true }, // in minutes
  priceRange: { type: String, enum: ["$", "$$", "$$$"], default: "$" },
  image: { type: String },
  description: { type: String },
  menu: [
    {
      name: String,
      price: Number,
      description: String,
      image: String,
    },
  ],
});

module.exports = mongoose.model("Restaurant", RestaurantSchema);
