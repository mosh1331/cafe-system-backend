const express = require("express");
const router = express.Router();
const {
  createWaste,
  getWasteLogs
} = require("../controllers/wasteController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

router.route("/")
  .get(protect, authorizeRoles("admin"), getWasteLogs)
  .post(protect, authorizeRoles("admin"), createWaste);

module.exports = router;
