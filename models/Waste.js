// models/Waste.js
const mongoose = require("mongoose");

const wasteSchema = new mongoose.Schema({
  ingredient: { type: mongoose.Schema.Types.ObjectId, ref: "Ingredient" },
  quantity: Number,
  reason: String
}, { timestamps: true });

module.exports = mongoose.model("Waste", wasteSchema);
