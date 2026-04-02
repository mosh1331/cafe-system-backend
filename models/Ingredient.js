const mongoose = require("mongoose");

const ingredientSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true
    },

    unit: {
      type: String,
      enum: ["kg", "gram", "litre", "ml", "piece"],
      required: true
    },

    currentStock: {
      type: Number,
      default: 0
    },

    minimumStock: {
      type: Number,
      default: 0
    },

    costPerUnit: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Ingredient", ingredientSchema);