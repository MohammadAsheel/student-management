const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/database");
const studentRoutes = require("./routes/studentRoutes");

// Load environment variables with absolute path
dotenv.config({ path: require('path').resolve(__dirname, '.env') });

// Debug: Check if environment variables are loaded
console.log('Environment check:', {
  mongoUri: process.env.MONGO_URI ? 'defined' : 'undefined',
  port: process.env.PORT
});

// Connect to MongoDB
connectDB();

const app = express();

// Enhanced CORS configuration
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type']
}));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path} - Body:`, req.body);
  next();
});

app.use(express.json());
app.use("/api/students", studentRoutes);

const PORT = process.env.PORT || 5000;
const HOST = '127.0.0.1';
console.log(`Starting server on ${HOST}:${PORT}`);
app.listen(PORT, HOST, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log('Try adding a student with:');
    console.log(`curl -X POST -H "Content-Type: application/json" -d '{"name":"Test Student","email":"test@example.com"}' http://localhost:${PORT}/api/students`);
});
