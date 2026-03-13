const Stock = require('../models/Stock');
const { getQuote, getHistory } = require('../utils/stockAPI');

const getStocks = async (req, res) => {
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 20);
  const skip = (page - 1) * limit;
  const [stocks, total] = await Promise.all([
    Stock.find().sort({ symbol: 1 }).skip(skip).limit(limit),
    Stock.countDocuments()
  ]);
  res.json({ data: stocks, page, total, pages: Math.ceil(total / limit) });
};

const getStockBySymbol = async (req, res) => {
  const symbol = req.params.symbol.toUpperCase();
  const stock = await Stock.findOne({ symbol });
  const quote = await getQuote(symbol);
  const history = await getHistory(symbol);
  res.json({ ...stock?.toObject(), ...quote, history });
};

const searchStocks = async (req, res) => {
  const q = req.query.q || '';
  const results = await Stock.find({
    $or: [
      { symbol: { $regex: q, $options: 'i' } },
      { companyName: { $regex: q, $options: 'i' } }
    ]
  }).limit(20);
  res.json(results);
};

module.exports = { getStocks, getStockBySymbol, searchStocks };
