const Purchase = require("../models/Purchase");
const Ingredient = require("../models/Ingredient");
const asyncHandler = require("../middleware/asyncHandler");

exports.getPurchases = asyncHandler(async (req, res) => {
  const purchases = await Purchase.find().populate("ingredient");
  res.json(purchases);
});

exports.createPurchase = asyncHandler(async (req, res) => {
  const { ingredient, quantity, totalCost } = req.body;

  const purchase = await Purchase.create({
    ingredient,
    quantity,
    totalCost
  });

  await Ingredient.findByIdAndUpdate(ingredient, {
    $inc: { currentStock: quantity }
  });

  res.status(201).json(purchase);
});
