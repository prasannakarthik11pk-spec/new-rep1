const { data, generateId } = require('../models/data');

function listProducts(req, res) {
  res.json(data.products);
}

function getProduct(req, res) {
  const p = data.products.find(p => p.id === req.params.id);
  if (!p) return res.status(404).json({ message: 'Product not found' });
  res.json(p);
}

function createProduct(req, res) {
  const { name, brand, price } = req.body;
  if (!name) return res.status(400).json({ message: 'Product name required' });
  const product = { id: generateId('p_'), name, brand: brand || '', price: price || 0 };
  data.products.push(product);
  res.status(201).json({ message: 'Product created', product });
}

function updateProduct(req, res) {
  const product = data.products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  product.name = req.body.name || product.name;
  product.brand = req.body.brand || product.brand;
  if (req.body.price !== undefined) product.price = req.body.price;
  res.json({ message: 'Product updated', product });
}

function deleteProduct(req, res) {
  const before = data.products.length;
  data.products = data.products.filter(p => p.id !== req.params.id);
  if (data.products.length === before) return res.status(404).json({ message: 'Product not found' });
  res.json({ message: 'Product deleted' });
}

module.exports = { listProducts, getProduct, createProduct, updateProduct, deleteProduct };
