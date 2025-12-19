const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { data } = require('../models/data');
const { SECRET } = require('../middleware/auth');

function createToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: '8h' });
}

async function adminSignup(req, res) {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: 'username and password required' });
  if (data.admins.find(a => a.username === username)) return res.status(400).json({ message: 'Admin exists' });
  const hash = bcrypt.hashSync(password, 8);
  data.admins.push({ username, password: hash, role: 'admin' });
  const token = createToken({ username, role: 'admin' });
  res.json({ message: 'Admin created', token });
}

async function adminLogin(req, res) {
  const { username, password } = req.body;
  const admin = data.admins.find(a => a.username === username);
  if (!admin) return res.status(401).json({ message: 'Invalid credentials' });
  if (!bcrypt.compareSync(password, admin.password)) return res.status(401).json({ message: 'Invalid credentials' });
  const token = createToken({ username, role: 'admin' });
  res.json({ message: 'Login successful', token });
}

async function userSignup(req, res) {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: 'username and password required' });
  if (data.users.find(u => u.username === username)) return res.status(400).json({ message: 'User exists' });
  const hash = bcrypt.hashSync(password, 8);
  data.users.push({ username, password: hash, role: 'user' });
  const token = createToken({ username, role: 'user' });
  res.json({ message: 'User created', token });
}

async function userLogin(req, res) {
  const { username, password } = req.body;
  const user = data.users.find(u => u.username === username);
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  if (!bcrypt.compareSync(password, user.password)) return res.status(401).json({ message: 'Invalid credentials' });
  const token = createToken({ username, role: 'user' });
  res.json({ message: 'Login successful', token });
}

module.exports = { adminSignup, adminLogin, userSignup, userLogin };
