const Sale = require("../models/Sale");
const asyncHandler = require("../middleware/asyncHandler");

exports.getSales = asyncHandler(async (req, res) => {
  const sales = await Sale.find()
    .populate("order")
    .sort({ createdAt: -1 });

  res.json(sales);
});
