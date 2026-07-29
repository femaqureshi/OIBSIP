const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  ingredientName: { type: String, required: true },
  quantity: { type: Number, required: true },
  unit: { type: String, default: 'kg' },
  lowStockThreshold: { type: Number, default: 5 }
}, { timestamps: true });

module.exports = mongoose.model('Inventory', inventorySchema);