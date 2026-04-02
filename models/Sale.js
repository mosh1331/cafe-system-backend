// models/Sale.js
const mongoose = require("mongoose");

const saleSchema = new mongoose.Schema({
  order: { type: mongoose.Schema.Types.ObjectId, ref: "Order" },
  totalAmount: Number,
  paymentMethod: String
}, { timestamps: true });

module.exports = mongoose.model("Sale", saleSchema);
