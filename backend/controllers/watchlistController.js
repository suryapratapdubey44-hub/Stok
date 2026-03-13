const Watchlist = require('../models/Watchlist');

const addToWatchlist = async (req, res) => {
  const stockSymbol = req.body.stockSymbol?.toUpperCase();
  if (!stockSymbol) return res.status(400).json({ message: 'stockSymbol required' });
  const item = await Watchlist.findOneAndUpdate(
    { userId: req.user._id, stockSymbol },
    { userId: req.user._id, stockSymbol },
    { new: true, upsert: true }
  );
  res.status(201).json(item);
};

const removeFromWatchlist = async (req, res) => {
  const stockSymbol = req.body.stockSymbol?.toUpperCase() || req.params.symbol?.toUpperCase();
  await Watchlist.deleteOne({ userId: req.user._id, stockSymbol });
  res.json({ message: 'Removed from watchlist' });
};

const getWatchlist = async (req, res) => {
  const items = await Watchlist.find({ userId: req.user._id }).sort({ createdAt: -1 });
  res.json(items);
};

module.exports = { addToWatchlist, removeFromWatchlist, getWatchlist };
