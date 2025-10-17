const mongoose = require('mongoose');
const OrderSchema = new mongoose.Schema({
user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
items: [{
menuItem: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem' },
quantity: Number,
priceAtPurchase: Number
}],
total: Number,
status: { type: String, default: 'pending' },
createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Order', OrderSchema);