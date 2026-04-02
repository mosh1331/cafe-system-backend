const express = require("express");
const router = express.Router();
const {
  loginUser,
  registerUser,
  getUsers
} = require("../controllers/authController.js");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Login
router.post("/login", loginUser);

// Register (Only Admin should create users after first setup)
router.post(
  "/register",
  protect,
  authorizeRoles("admin"),
  registerUser
);

router.get(
  '/users',
  protect,
  authorizeRoles("admin"),
  getUsers
)

module.exports = router;
