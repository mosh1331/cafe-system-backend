const express = require("express");
const router = express.Router();
const {
  createPurchase,
  getPurchases
} = require("../controllers/purchaseController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

router.route("/")
  .get(protect, authorizeRoles("admin"), getPurchases)
  .post(protect, authorizeRoles("admin"), createPurchase);

module.exports = router;
