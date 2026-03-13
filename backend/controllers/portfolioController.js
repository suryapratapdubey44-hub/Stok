const Portfolio = require('../models/Portfolio');
const Transaction = require('../models/Transaction');
const User = require('../models/User');
const { getQuote } = require('../utils/stockAPI');

const getPortfolio = async (req, res) => {
  const holdings = await Portfolio.find({ userId: req.user._id });
  const enriched = await Promise.all(
    holdings.map(async (h) => {
      const quote = await getQuote(h.stockSymbol);
      const currentValue = quote.currentPrice * h.quantity;
      const invested = h.avgPrice * h.quantity;
      return {
        ...h.toObject(),
        currentPrice: quote.currentPrice,
        currentValue,
        pnl: currentValue - invested
      };
    })
  );

  res.json(enriched);
};

const getPortfolioValue = async (req, res) => {
  const user = await User.findById(req.user._id);
  const holdings = await Portfolio.find({ userId: req.user._id });

  let stocksValue = 0;
  for (const h of holdings) {
    const quote = await getQuote(h.stockSymbol);
    stocksValue += quote.currentPrice * h.quantity;
  }

  res.json({
    cash: user.balance,
    stocksValue,
    totalValue: user.balance + stocksValue
  });
};

const getTransactions = async (req, res) => {
  const transactions = await Transaction.find({ userId: req.user._id }).sort({ timestamp: -1 });
  res.json(transactions);
};

module.exports = { getPortfolio, getPortfolioValue, getTransactions };
