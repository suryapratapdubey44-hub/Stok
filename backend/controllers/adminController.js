const User = require('../models/User');
const Stock = require('../models/Stock');
const Transaction = require('../models/Transaction');

const createStock = async (req, res) => {
  const stock = await Stock.create(req.body);
  res.status(201).json(stock);
};

const updateStock = async (req, res) => {
  const { symbol } = req.params;
  const stock = await Stock.findOneAndUpdate({ symbol: symbol.toUpperCase() }, req.body, { new: true });
  if (!stock) return res.status(404).json({ message: 'Stock not found' });
  return res.json(stock);
};

const deleteStock = async (req, res) => {
  const { symbol } = req.params;
  await Stock.deleteOne({ symbol: symbol.toUpperCase() });
  res.json({ message: 'Stock removed' });
};

const adminStats = async (req, res) => {
  const [userCount, totalTrades, stockCount] = await Promise.all([
    User.countDocuments(),
    Transaction.countDocuments(),
    Stock.countDocuments()
  ]);
  res.json({ userCount, totalTrades, stockCount });
};

module.exports = { createStock, updateStock, deleteStock, adminStats };
