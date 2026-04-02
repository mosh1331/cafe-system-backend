const Waste = require("../models/Waste");
const Ingredient = require("../models/Ingredient");
const asyncHandler = require("../middleware/asyncHandler");

exports.getWasteLogs = asyncHandler(async (req, res) => {
  const wasteLogs = await Waste.find().populate("ingredient");
  res.json(wasteLogs);
});

exports.createWaste = asyncHandler(async (req, res) => {
  const { ingredient, quantity, reason } = req.body;

  const waste = await Waste.create({
    ingredient,
    quantity,
    reason
  });

  await Ingredient.findByIdAndUpdate(ingredient, {
    $inc: { currentStock: -quantity }
  });

  res.status(201).json(waste);
});
