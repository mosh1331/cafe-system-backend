const Order = require('../models/Order')
const MenuItem = require('../models/MenuItem')
const Sale = require('../models/Sale')
const asyncHandler = require('../middleware/asyncHandler')
const { reduceStock } = require('../utils/stockManager')

exports.getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find()
    .populate('items.menuItem')
    .sort({ createdAt: -1 })

  res.json(orders)
})

exports.createOrder = asyncHandler(async (req, res) => {
  const { tableNumber, items } = req.body

  let totalAmount = 0

  for (let item of items) {
    const menu = await MenuItem.findById(item.menuItem).populate(
      'ingredients.ingredient'
    )

    if (!menu) {
      res.status(404)
      throw new Error('Menu item not found')
    }

    totalAmount += menu.price * item.quantity

    await reduceStock(menu, item.quantity)
  }

  const order = await Order.create({
    tableNumber,
    items,
    totalAmount
  })

  const populatedOrder = await Order.findById(order._id).populate(
    'items.menuItem'
  )

  // 🔥 Emit to KOT
  const io = req.app.get('io')
  io.emit('new-order', populatedOrder)

  res.status(201).json(populatedOrder)
})

exports.updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body

  const order = await Order.findById(req.params.id).populate('items.menuItem')

  if (!order) {
    res.status(404)
    throw new Error('Order not found')
  }

  order.status = status
  await order.save()

  // If paid → create sale
  if (status === 'paid') {
    await Sale.create({
      order: order._id,
      totalAmount: order.totalAmount,
      paymentMethod: 'cash'
    })
  }

  // 🔥 Emit update
  const io = req.app.get('io')
  io.emit('order-updated', order)

  res.json(order)
})
