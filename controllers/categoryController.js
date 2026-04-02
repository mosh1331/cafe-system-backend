const Category = require('../models/Category')
const asyncHandler = require('../middleware/asyncHandler')

exports.getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find().sort({ name: 1 })
  res.json(categories)
})

exports.createCategory = asyncHandler(async (req, res) => {
  const category = await Category.create(req.body)
  res.status(201).json(category)
})
