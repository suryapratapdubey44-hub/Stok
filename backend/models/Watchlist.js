const mongoose = require('mongoose');

const watchlistSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    stockSymbol: { type: String, required: true, uppercase: true, index: true }
  },
  { timestamps: true }
);

watchlistSchema.index({ userId: 1, stockSymbol: 1 }, { unique: true });

module.exports = mongoose.model('Watchlist', watchlistSchema);
