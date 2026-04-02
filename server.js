const express = require('express')
const dotenv = require('dotenv')
const http = require("http");
const cors = require('cors')
const morgan = require('morgan')
const connectDB = require('./config/db')
const { errorHandler } = require('./middleware/errorMiddleware')
const { Server } = require("socket.io");

dotenv.config()
connectDB()

const app = express()
const server = http.createServer(app);
// const allowedOrigins = ['http://localhost:3000', 'http://127.0.0.1:3000']
const allowedOrigins = [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'http://10.65.69.239:3000'
]

const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    methods: ["GET", "POST"]
  }
});
// Make io accessible everywhere
app.set("io", io);
// Middleware
app.use(express.json())

app.use(
  cors({
    origin: function (origin, callback) {
      // allow requests with no origin (like Postman)
      if (!origin) return callback(null, true)

      if (allowedOrigins.includes(origin)) {
        callback(null, true)
      } else {
        callback(new Error('Not allowed by CORS'))
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
)

app.use(morgan('dev'))
app.use(errorHandler)

app.use('/api/auth', require('./routes/authRoutes'))

// Routes
app.use('/api/ingredients', require('./routes/ingredientRoutes'))
app.use('/api/menu', require('./routes/menuRoutes'))
app.use('/api/categories', require('./routes/categoryRoutes'))
app.use('/api/purchases', require('./routes/purchaseRoutes'))
app.use('/api/orders', require('./routes/orderRoutes'))
app.use('/api/sales', require('./routes/saleRoutes'))
app.use('/api/waste', require('./routes/wasteRoutes'))
app.use("/api/dashboard", require("./routes/dashboardRoutes"));

app.get('/', (req, res) => {
  res.send('Cafe Management API Running...')
})

// Socket connection
io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});


server.listen(process.env.PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${process.env.PORT}`)
})
