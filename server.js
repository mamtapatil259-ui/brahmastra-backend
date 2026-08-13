require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Routes import kar rahe hain
const authRoutes = require('./routes/auth');
const internshipRoutes = require('./routes/internship');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); // Request body ko JSON mein parse karne ke liye

// Database Connection - Yahan se options hata diye gaye hain
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB connected successfully!'))
.catch((err) => console.log('MongoDB connection error: ', err));

// API Routes setup
app.use('/api/auth', authRoutes);
app.use('/api/internships', internshipRoutes);

// Server Start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});