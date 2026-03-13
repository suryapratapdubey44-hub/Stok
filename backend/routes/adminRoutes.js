const express = require('express');
const { createStock, updateStock, deleteStock, adminStats } = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/stats', protect, adminOnly, adminStats);
router.post('/stock', protect, adminOnly, createStock);
router.put('/stock/:symbol', protect, adminOnly, updateStock);
router.delete('/stock/:symbol', protect, adminOnly, deleteStock);

module.exports = router;
