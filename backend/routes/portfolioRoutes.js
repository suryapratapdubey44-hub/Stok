const express = require('express');
const { getPortfolio, getPortfolioValue, getTransactions } = require('../controllers/portfolioController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();
router.get('/', protect, getPortfolio);
router.get('/value', protect, getPortfolioValue);
router.get('/transactions', protect, getTransactions);

module.exports = router;
