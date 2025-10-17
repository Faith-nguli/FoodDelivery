
const express = require("express");
const router = express.Router();
const Order = require("../models/Order"); // ✅ make sure the model exists

// ✅ Get all orders
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (error) {
    console.error("Error fetching orders:", error.message);
    res.status(500).json({ message: "Server error fetching orders" });
  }
});

// ✅ Create a new order
router.post("/", async (req, res) => {
  try {
    const { user, restaurant, items, totalPrice } = req.body;

    const newOrder = new Order({
      user,
      restaurant,
      items,
      totalPrice,
      status: "pending",
    });

    await newOrder.save();
    res.status(201).json(newOrder);
  } catch (error) {
    console.error("Error creating order:", error.message);
    res.status(500).json({ message: "Server error creating order" });
  }
});

module.exports = router;
