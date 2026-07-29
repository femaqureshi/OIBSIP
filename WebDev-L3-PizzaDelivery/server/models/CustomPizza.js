const mongoose = require('mongoose');
const customPizzaSchema = new mongoose.Schema({
  base: String, sauce: String, cheese: String, vegetables: [String],
  price: Number
}, { timestamps: true });
module.exports = mongoose.model('CustomPizza', customPizzaSchema);