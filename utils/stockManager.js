const Ingredient = require("../models/Ingredient");

exports.reduceStock = async (menuItem, quantity) => {
  for (let ing of menuItem.ingredients) {
    const usedQty = ing.quantity * quantity;

    const ingredient = await Ingredient.findById(ing.ingredient);

    if (ingredient.currentStock < usedQty) {
      throw new Error(`Insufficient stock for ${ingredient.name}`);
    }

    ingredient.currentStock -= usedQty;
    await ingredient.save();
  }
};
