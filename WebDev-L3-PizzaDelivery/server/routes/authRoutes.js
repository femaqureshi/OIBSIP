const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const genToken = (user) => jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });

// User registration
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: 'Email already registered' });
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashed, role: 'customer' });
  res.status(201).json({ token: genToken(user), user: { name: user.name, email: user.email, role: user.role } });
});

// User login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email, role: 'customer' });
  if (!user || !(await bcrypt.compare(password, user.password)))
    return res.status(400).json({ message: 'Invalid credentials' });
  res.json({ token: genToken(user), user: { name: user.name, email: user.email, role: user.role } });
});

// Admin login
router.post('/admin/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email, role: 'admin' });
  if (!user || !(await bcrypt.compare(password, user.password)))
    return res.status(400).json({ message: 'Invalid admin credentials' });
  res.json({ token: genToken(user), user: { name: user.name, email: user.email, role: user.role } });
});

// Forgot password (simplified for SIP scope)
router.post('/forgot-password', async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ message: 'No account with that email' });
  const resetToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '15m' });
  const sendMail = require('../utils/mailer');
  sendMail(email, { customerName: user.name, totalAmount: null, resetLink: `http://localhost:5173/reset-password/${resetToken}` });
  res.json({ message: 'Reset link sent to your email' });
});

module.exports = router;