const express = require("express");
const router = express.Router();
const { getSales } = require("../controllers/saleController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

router.get("/", protect, authorizeRoles("admin"), getSales);

module.exports = router;
