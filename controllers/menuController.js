const MenuItem = require("../models/MenuItem");
const asyncHandler = require("../middleware/asyncHandler");

exports.getMenuItems = asyncHandler(async (req, res) => {
  const menuItems = await MenuItem.find()
    .populate("category", "name")
    .populate("ingredients.ingredient", "name unit costPerUnit");

  const formatted = menuItems.map((item) => {
    let totalIngredientCost = 0;

    const ingredients = item.ingredients.map((ing) => {
      const ingredientCost =
        ing.quantity * (ing.ingredient?.costPerUnit || 0);

      totalIngredientCost += ingredientCost;

      return {
        _id: ing.ingredient?._id,
        name: ing.ingredient?.name,
        unit: ing.ingredient?.unit,
        costPerUnit: ing.ingredient?.costPerUnit,
        quantityUsed: ing.quantity,
        totalCost: ingredientCost
      };
    });

    return {
      _id: item._id,
      name: item.name,
      price: item.price,
      category: item.category,
      ingredients,
      totalIngredientCost,
      profitPerItem: item.price - totalIngredientCost
    };
  });

  res.json(formatted);
});

exports.createMenuItem = asyncHandler(async (req, res) => {
  const { name, price, category, ingredients } = req.body;

  if (!name || !price || !category) {
    res.status(400);
    throw new Error("Missing required fields");
  }

  const menuItem = await MenuItem.create({
    name,
    price,
    category,
    ingredients
  });

  const populated = await MenuItem.findById(menuItem._id)
    .populate("category", "name")
    .populate("ingredients.ingredient", "name");

  res.status(201).json(populated);
});

exports.updateMenuItem = asyncHandler(async (req, res) => {
  const menuItem = await MenuItem.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  )
    .populate("category", "name")
    .populate("ingredients.ingredient", "name");

  if (!menuItem) {
    res.status(404);
    throw new Error("Menu item not found");
  }

  res.json(menuItem);
});

exports.deleteMenuItem = asyncHandler(async (req, res) => {
  const menuItem = await MenuItem.findById(req.params.id);

  if (!menuItem) {
    res.status(404);
    throw new Error("Menu item not found");
  }

  await menuItem.deleteOne();
  res.json({ message: "Menu item deleted" });
});