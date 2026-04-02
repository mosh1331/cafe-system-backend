const User = require('../models/User')
const jwt = require('jsonwebtoken')
const asyncHandler = require('../middleware/asyncHandler')

/* ================= TOKEN ================= */

const generateToken = id => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '7d'
  })
}

/* ================= LOGIN ================= */

exports.loginUser = asyncHandler(async (req, res) => {
  let { username, password } = req.body

  if (!username || !password) {
    res.status(400)
    throw new Error('Username and password are required')
  }

  username = username.trim().toLowerCase()

  const user = await User.findOne({ username })

  if (!user || !(await user.matchPassword(password))) {
    res.status(401)
    throw new Error('Invalid credentials')
  }

  res.status(200).json({
    user: {
      _id: user._id,
      username: user.username,
      role: user.role
    },
    token: generateToken(user._id)
  })
})

/* ================= REGISTER ================= */

exports.registerUser = asyncHandler(async (req, res) => {
  let { username, password, role } = req.body

  if (!username || !password || !role) {
    res.status(400)
    throw new Error('All fields are required')
  }

  username = username.trim().toLowerCase()

  const allowedRoles = ['admin', 'waiter', 'kitchen']

  if (!allowedRoles.includes(role)) {
    res.status(400)
    throw new Error('Invalid role')
  }

  const userExists = await User.findOne({ username })

  if (userExists) {
    res.status(400)
    throw new Error('Username already exists')
  }

  const user = await User.create({
    username,
    password,
    role
  })

  res.status(201).json({
    _id: user._id,
    username: user.username,
    role: user.role
  })
})

/* ================= GET ALL USERS ================= */

exports.getUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select('-password')
  res.json(users)
})

/* ================= GET CURRENT USER ================= */

exports.getCurrentUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select('-password')

  if (!user) {
    res.status(404)
    throw new Error('User not found')
  }

  res.json(user)
})

/* ================= UPDATE USER ================= */

exports.updateUser = asyncHandler(async (req, res) => {
  const { username, role, password } = req.body

  const user = await User.findById(req.params.id)

  if (!user) {
    res.status(404)
    throw new Error('User not found')
  }

  if (username) user.username = username.trim().toLowerCase()
  if (role) user.role = role
  if (password) user.password = password // will auto-hash

  await user.save()

  res.json({
    _id: user._id,
    username: user.username,
    role: user.role
  })
})

/* ================= DELETE USER ================= */

exports.deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id)

  if (!user) {
    res.status(404)
    throw new Error('User not found')
  }

  // Prevent deleting yourself
  if (user._id.toString() === req.user._id.toString()) {
    res.status(400)
    throw new Error('You cannot delete yourself')
  }

  // Prevent deleting last admin
  if (user.role === 'admin') {
    const adminCount = await User.countDocuments({ role: 'admin' })
    if (adminCount <= 1) {
      res.status(400)
      throw new Error('Cannot delete last admin')
    }
  }

  await user.deleteOne()

  res.json({ message: 'User deleted successfully' })
})