const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const cron = require('node-cron');
const nodemailer = require('nodemailer');
const Inventory = require('./models/Inventory');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/menu', require('./routes/menuRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/inventory', require('./routes/inventoryRoutes'));
app.use('/api/payment', require('./routes/paymentRoutes'));
app.use('/api/auth', require('./routes/authRoutes'));

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected successfully!'))
  .catch((err) => console.log('❌ MongoDB connection error:', err));

// Test Route
app.get('/', (req, res) => {
  res.send('Pizza Delivery API is running...');
});

// Automated Low-Stock Alert Cron Job (checks every 10 minutes)
cron.schedule('*/10 * * * *', async () => {
  try {
    const lowStock = await Inventory.find({ $expr: { $lt: ["$quantity", "$lowStockThreshold"] } });
    if (lowStock.length) {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
      });
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        subject: 'Low Stock Alert - PizzaExpress',
        text: `Low stock items: ${lowStock.map(i => `${i.ingredientName} (${i.quantity} left)`).join(', ')}`
      });
      console.log('Low stock alert email sent');
    }
  } catch (err) {
    console.error('Cron job error:', err.message);
  }
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));