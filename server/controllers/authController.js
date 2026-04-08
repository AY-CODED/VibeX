const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { z } = require('zod');
const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET || 'secret', { expiresIn: '30d' });
exports.signup = async (req, res) => {
  try {
    const { username, email, password } = z.object({ username: z.string().min(3), email: z.string().email(), password: z.string().min(6) }).parse(req.body);
    if (await User.findOne({ $or: [{ email }, { username }] })) return res.status(400).json({ message: 'User exists' });
    const user = await User.create({ username, email, password });
    const token = generateToken(user._id);
    res.cookie('token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', maxAge: 30 * 24 * 3600000 });
    res.status(201).json({ _id: user._id, username: user.username, email: user.email, currentVibe: user.currentVibe });
  } catch (error) { res.status(400).json({ message: error.message }); }
};
exports.login = async (req, res) => {
  try {
    const { email, password } = z.object({ email: z.string().email(), password: z.string() }).parse(req.body);
    const user = await User.findOne({ email });
    if (user && (await user.comparePassword(password))) {
      const token = generateToken(user._id);
      res.cookie('token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', maxAge: 30 * 24 * 3600000 });
      res.json({ _id: user._id, username: user.username, email: user.email, currentVibe: user.currentVibe });
    } else res.status(401).json({ message: 'Invalid credentials' });
  } catch (error) { res.status(400).json({ message: error.message }); }
};
exports.logout = (req, res) => { res.cookie('token', '', { httpOnly: true, expires: new Date(0) }); res.json({ message: 'Logged out' }); };
exports.getMe = async (req, res) => res.json(req.user);
