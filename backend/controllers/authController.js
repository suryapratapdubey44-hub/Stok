const jwt = require('jsonwebtoken');
const validator = require('validator');
const User = require('../models/User');

const createToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

const register = async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: 'All fields required' });
  if (!validator.isEmail(email)) return res.status(400).json({ message: 'Invalid email' });

  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ message: 'User already exists' });

  const user = await User.create({ name, email, password });
  const token = createToken(user._id);
  return res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role, balance: user.balance } });
};

const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  const token = createToken(user._id);
  return res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role, balance: user.balance } });
};

const me = async (req, res) => res.json(req.user);

module.exports = { register, login, me };
