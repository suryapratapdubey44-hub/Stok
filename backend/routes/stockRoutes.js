const express = require('express');
const { getStocks, getStockBySymbol, searchStocks } = require('../controllers/stockController');

const router = express.Router();
router.get('/', getStocks);
router.get('/search', searchStocks);
router.get('/:symbol', getStockBySymbol);

module.exports = router;
