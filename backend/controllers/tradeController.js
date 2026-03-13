const User = require('../models/User');
const Portfolio = require('../models/Portfolio');
const Transaction = require('../models/Transaction');
const { getQuote } = require('../utils/stockAPI');

const buyStock = async (req, res) => {
  const { stockSymbol, quantity } = req.body;
  const symbol = stockSymbol?.toUpperCase();
  if (!symbol || !quantity || quantity < 1) return res.status(400).json({ message: 'Invalid order' });

  const quote = await getQuote(symbol);
  const price = quote.currentPrice;
  const total = price * quantity;

  const user = await User.findById(req.user._id);
  if (user.balance < total) return res.status(400).json({ message: 'Insufficient balance' });

  let holding = await Portfolio.findOne({ userId: user._id, stockSymbol: symbol });
  if (!holding) {
    holding = await Portfolio.create({ userId: user._id, stockSymbol: symbol, quantity, avgPrice: price });
  } else {
    const newQty = holding.quantity + quantity;
    holding.avgPrice = ((holding.avgPrice * holding.quantity) + total) / newQty;
    holding.quantity = newQty;
    await holding.save();
  }

  user.balance -= total;
  await user.save();
  await Transaction.create({ userId: user._id, stockSymbol: symbol, type: 'BUY', price, quantity, total });

  res.status(201).json({ message: 'Buy order executed', balance: user.balance });
};

const sellStock = async (req, res) => {
  const { stockSymbol, quantity } = req.body;
  const symbol = stockSymbol?.toUpperCase();
  if (!symbol || !quantity || quantity < 1) return res.status(400).json({ message: 'Invalid order' });

  const holding = await Portfolio.findOne({ userId: req.user._id, stockSymbol: symbol });
  if (!holding || holding.quantity < quantity) return res.status(400).json({ message: 'Not enough shares' });

  const quote = await getQuote(symbol);
  const price = quote.currentPrice;
  const total = price * quantity;

  holding.quantity -= quantity;
  if (holding.quantity === 0) await holding.deleteOne();
  else await holding.save();

  const user = await User.findById(req.user._id);
  user.balance += total;
  await user.save();

  await Transaction.create({ userId: user._id, stockSymbol: symbol, type: 'SELL', price, quantity, total });
  res.status(201).json({ message: 'Sell order executed', balance: user.balance });
};

module.exports = { buyStock, sellStock };
