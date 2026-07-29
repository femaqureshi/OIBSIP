const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const sendOrderConfirmation = require('../utils/mailer');
const Inventory = require('../models/Inventory');

router.get('/', async (req, res) => {
  const orders = await Order.find().populate('items.menuItem');
  res.json(orders);
});

router.post('/', async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();

    // Decrement 'Pizza Bases' stock by the number of items ordered
    await Inventory.updateOne(
      { ingredientName: 'Pizza Bases' },
      { $inc: { quantity: -order.items.length } }
    );

    if (typeof sendOrderConfirmation === 'function') {
      sendOrderConfirmation(order.customerEmail, order);
    }
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put('/:id', async (req, res) => {
  const order = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(order);
});

module.exports = router;