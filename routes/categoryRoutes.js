const express = require("express");
const router = express.Router();
const {
  getCategories,
  createCategory
} = require("../controllers/categoryController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

router.route("/")
  .get(protect, getCategories)
  .post(protect, authorizeRoles("admin"), createCategory);

module.exports = router;
