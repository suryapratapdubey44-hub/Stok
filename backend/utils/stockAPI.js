const axios = require('axios');
const NodeCache = require('node-cache');

const stockCache = new NodeCache({ stdTTL: 60, checkperiod: 30 });

const getQuote = async (symbol) => {
  const key = `quote-${symbol}`;
  const cached = stockCache.get(key);
  if (cached) return cached;

  const response = await axios.get(process.env.ALPHA_VANTAGE_BASE_URL, {
    params: {
      function: 'GLOBAL_QUOTE',
      symbol,
      apikey: process.env.STOCK_API_KEY
    }
  });

  const quote = response.data['Global Quote'] || {};
  const mapped = {
    symbol,
    currentPrice: Number(quote['05. price'] || 0),
    changePercent: Number((quote['10. change percent'] || '0%').replace('%', ''))
  };

  stockCache.set(key, mapped);
  return mapped;
};

const getHistory = async (symbol) => {
  const key = `history-${symbol}`;
  const cached = stockCache.get(key);
  if (cached) return cached;

  const response = await axios.get(process.env.ALPHA_VANTAGE_BASE_URL, {
    params: {
      function: 'TIME_SERIES_DAILY',
      symbol,
      outputsize: 'compact',
      apikey: process.env.STOCK_API_KEY
    }
  });

  const series = response.data['Time Series (Daily)'] || {};
  const history = Object.entries(series)
    .slice(0, 30)
    .map(([date, item]) => ({
      date,
      close: Number(item['4. close'])
    }))
    .reverse();

  stockCache.set(key, history);
  return history;
};

module.exports = { getQuote, getHistory };
