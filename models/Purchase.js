const mongoose = require("mongoose");

const purchaseSchema = new mongoose.Schema(
  {
    ingredient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ingredient",
      required: true
    },

    quantity: {
      type: Number,
      required: true
    },

    totalCost: {
      type: Number,
      required: true
    },

    supplier: {
      type: String,
      default: ""
    },

    invoiceNumber: {
      type: String,
      default: ""
    },

    expiryDate: {
      type: Date
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Purchase", purchaseSchema);
