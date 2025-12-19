const { data } = require('../models/data');

function addToCart(req, res) {
  const username = req.user && req.user.username;
  if (!username) return res.status(401).json({ message: 'Unauthorized' });
  const { productId } = req.body;
  if (!productId) return res.status(400).json({ message: 'productId required' });
  if (!data.carts[username]) data.carts[username] = [];
  data.carts[username].push(productId);
  res.json({ message: 'Added to cart', cart: data.carts[username] });
}

function viewCart(req, res) {
  const username = req.user && req.user.username;
  if (!username) return res.status(401).json({ message: 'Unauthorized' });
  res.json(data.carts[username] || []);
}

function removeFromCart(req, res) {
  const username = req.user && req.user.username;
  if (!username) return res.status(401).json({ message: 'Unauthorized' });
  const { productId } = req.body;
  if (!productId) return res.status(400).json({ message: 'productId required' });
  data.carts[username] = (data.carts[username] || []).filter(id => id !== productId);
  res.json({ message: 'Removed from cart', cart: data.carts[username] });
}

module.exports = { addToCart, viewCart, removeFromCart };
