const Ingredient = require("../models/Ingredient");
const asyncHandler = require("../middleware/asyncHandler");
const StockAdjustment = require("../models/StockAdjustment");


exports.getIngredients = asyncHandler(async (req, res) => {
  const ingredients = await Ingredient.find().sort({ name: 1 });
  res.json(ingredients);
});

exports.createIngredient = asyncHandler(async (req, res) => {
  const ingredient = await Ingredient.create(req.body);
  res.status(201).json(ingredient);
});

exports.updateIngredient = asyncHandler(async (req, res) => {
  const ingredient = await Ingredient.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  if (!ingredient) {
    res.status(404);
    throw new Error("Ingredient not found");
  }

  res.json(ingredient);
});

exports.deleteIngredient = asyncHandler(async (req, res) => {
  const ingredient = await Ingredient.findById(req.params.id);

  if (!ingredient) {
    res.status(404);
    throw new Error("Ingredient not found");
  }

  await ingredient.deleteOne();
  res.json({ message: "Ingredient deleted" });
});



exports.adjustStock = asyncHandler(async (req, res) => {
  const { amount, reason } = req.body;

  if (!amount || isNaN(amount)) {
    res.status(400);
    throw new Error("Invalid adjustment amount");
  }

  const ingredient = await Ingredient.findById(req.params.id);

  if (!ingredient) {
    res.status(404);
    throw new Error("Ingredient not found");
  }

  const newStock = ingredient.currentStock + amount;

  if (newStock < 0) {
    res.status(400);
    throw new Error("Stock cannot be negative");
  }

  ingredient.currentStock = newStock;
  await ingredient.save();

  // Log adjustment
  await StockAdjustment.create({
    ingredient: ingredient._id,
    amount,
    reason: reason || "Manual adjustment",
    adjustedBy: req.user?._id
  });

  res.json(ingredient);
});