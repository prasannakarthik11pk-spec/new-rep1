const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { addToCart, viewCart, removeFromCart } = require('../controllers/cartController');

router.post('/', authenticate, addToCart);
router.get('/', authenticate, viewCart);
router.delete('/', authenticate, removeFromCart);

module.exports = router;
