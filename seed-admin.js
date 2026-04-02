const mongoose = require('mongoose')
const dotenv = require('dotenv')
const User = require('./models/User')

dotenv.config()
console.log('connecting mongo')

mongoose.connect(process.env.MONGO_URI)
console.log('connected mongo')

const createAdmin = async () => {
  try {
    const adminExists = await User.findOne({ role: 'admin' })

    if (adminExists) {
      console.log('Admin already exists')
      process.exit()
    }

    await User.create({
      username: 'admin',
      password: '5331',
      role: 'admin'
    })
    console.log('Admin created')
  } catch (error) {
    console.log(error, ';error')
  }

  process.exit()
}

createAdmin()
