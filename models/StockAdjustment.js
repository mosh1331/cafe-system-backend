const mongoose = require("mongoose");

const stockAdjustmentSchema = new mongoose.Schema(
  {
    ingredient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ingredient",
      required: true
    },

    amount: {
      type: Number,
      required: true
    },

    reason: {
      type: String,
      default: "Manual adjustment"
    },

    adjustedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("StockAdjustment", stockAdjustmentSchema);