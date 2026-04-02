const Sale = require("../models/Sale");
const Purchase = require("../models/Purchase");
const Waste = require("../models/Waste");
const asyncHandler = require("../middleware/asyncHandler");

exports.getDailyReport = asyncHandler(async (req, res) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const sales = await Sale.find({ createdAt: { $gte: today } });
  const purchases = await Purchase.find({ createdAt: { $gte: today } });
  const waste = await Waste.find({ createdAt: { $gte: today } });

  const totalSales = sales.reduce((sum, s) => sum + s.totalAmount, 0);
  const totalPurchases = purchases.reduce((sum, p) => sum + p.totalCost, 0);

  res.json({
    totalSales,
    totalPurchases,
    wasteCount: waste.length,
    estimatedProfit: totalSales - totalPurchases
  });
});
