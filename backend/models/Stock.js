const mongoose = require('mongoose');

const stockSchema = new mongoose.Schema(
  {
    symbol: { type: String, required: true, unique: true, uppercase: true, index: true },
    companyName: { type: String, required: true },
    currentPrice: { type: Number, required: true },
    changePercent: { type: Number, default: 0 },
    marketCap: { type: Number, default: 0 },
    sector: { type: String, default: 'Unknown' },
    source: { type: String, default: 'manual' },
    lastUpdated: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Stock', stockSchema);
