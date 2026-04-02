// models/Order.js
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  tableNumber: Number,
  items: [
    {
      menuItem: { type: mongoose.Schema.Types.ObjectId, ref: "MenuItem" },
      quantity: Number,
      price: Number
    }
  ],
  status: {
    type: String,
    enum: ["pending", "preparing","ready", "served", "paid"],
    default: "pending"
  },
  totalAmount: Number
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);
