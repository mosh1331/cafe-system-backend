const asyncHandler = require("../middleware/asyncHandler");
const Sale = require("../models/Sale");
const Order = require("../models/Order");
const Ingredient = require("../models/Ingredient");
const Waste = require("../models/Waste");
const MenuItem = require("../models/MenuItem");
const mongoose = require("mongoose");

exports.getDashboardData = asyncHandler(async (req, res) => {
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);

  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);

  // 1️⃣ Today Sales
  const todaySalesAgg = await Sale.aggregate([
    { $match: { createdAt: { $gte: todayStart } } },
    { $group: { _id: null, total: { $sum: "$totalAmount" } } }
  ]);

  const todaySales = todaySalesAgg[0]?.total || 0;

  // 2️⃣ Monthly Sales
  const monthlySalesAgg = await Sale.aggregate([
    { $match: { createdAt: { $gte: monthStart } } },
    { $group: { _id: null, total: { $sum: "$totalAmount" } } }
  ]);

  const monthlySales = monthlySalesAgg[0]?.total || 0;

  // 3️⃣ Today Orders Count
  const todayOrders = await Order.countDocuments({
    createdAt: { $gte: todayStart }
  });

  // 4️⃣ Pending Orders
  const pendingOrders = await Order.countDocuments({
    status: { $in: ["pending", "preparing"] }
  });

  // 5️⃣ Low Stock Count
  const lowStockCount = await Ingredient.countDocuments({
    $expr: { $lte: ["$currentStock", "$minimumStock"] }
  });

  // 6️⃣ Today Wastage Cost
  const wasteToday = await Waste.find({
    createdAt: { $gte: todayStart }
  }).populate("ingredient");

  const todayWastageCost = wasteToday.reduce((sum, w) => {
    return sum + (w.quantity * (w.ingredient?.pricePerUnit || 0));
  }, 0);

  // 7️⃣ Top Selling Items (Today)
  const topItems = await Order.aggregate([
    { $match: { createdAt: { $gte: todayStart } } },
    { $unwind: "$items" },
    {
      $group: {
        _id: "$items.menuItem",
        totalQty: { $sum: "$items.quantity" }
      }
    },
    { $sort: { totalQty: -1 } },
    { $limit: 5 }
  ]);

  const populatedTopItems = await MenuItem.populate(topItems, {
    path: "_id",
    select: "name"
  });

  const formattedTopItems = populatedTopItems.map(item => ({
    name: item._id?.name,
    quantitySold: item.totalQty
  }));

  // 8️⃣ Recent Orders
  const recentOrders = await Order.find()
    .sort({ createdAt: -1 })
    .limit(5)
    .select("tableNumber totalAmount status createdAt");

  res.json({
    todaySales,
    monthlySales,
    todayOrders,
    pendingOrders,
    lowStockCount,
    todayWastageCost,
    topItems: formattedTopItems,
    recentOrders
  });
});