const mongoose = require("mongoose");

const MenuItemSchema = new mongoose.Schema({
  restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant", required: true },
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  image: String,
  isSpecial: { type: Boolean, default: false },
});

module.exports = mongoose.model("MenuItem", MenuItemSchema);
