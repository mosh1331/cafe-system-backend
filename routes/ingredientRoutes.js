const express = require('express')
const router = express.Router()
const {
  getIngredients,
  createIngredient,
  updateIngredient,
  deleteIngredient,
  adjustStock
} = require('../controllers/ingredientController')

const { protect } = require('../middleware/authMiddleware')
const { authorizeRoles } = require('../middleware/roleMiddleware')

router
  .route('/')
  .get(protect, getIngredients)
  .post(protect, authorizeRoles('admin'), createIngredient)
  
router.put('/:id/adjust', protect, authorizeRoles('admin'), adjustStock)

router
  .route('/:id')
  .put(protect, authorizeRoles('admin'), updateIngredient)
  .delete(protect, authorizeRoles('admin'), deleteIngredient)

module.exports = router
