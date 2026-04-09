const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { z } = require('zod');
const genToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET || 'secret', { expiresIn: '30d' });
exports.signup = async (req, res) => {
  try {
    const { username, email, password } = z.object({ username: z.string().min(3), email: z.string().email(), password: z.string().min(6) }).parse(req.body);
    if (await User.findOne({ $or: [{ email }, { username }] })) return res.status(400).json({ message: 'User exists' });
    const u = await User.create({ username, email, password });
    res.cookie('token', genToken(u._id), { httpOnly: true, maxAge: 30*24*3600000 });
    res.status(201).json(u);
  } catch (e) { res.status(400).json({ message: e.message }); }
};
exports.login = async (req, res) => {
  const { email, password } = req.body;
  const u = await User.findOne({ email });
  if (u && await u.comparePassword(password)) {
    res.cookie('token', genToken(u._id), { httpOnly: true, maxAge: 30*24*3600000 });
    res.json(u);
  } else res.status(401).json({ message: 'Invalid' });
};
exports.logout = (req, res) => { res.cookie('token', '', { expires: new Date(0) }); res.json({ message: 'ok' }); };
exports.getMe = (req, res) => res.json(req.user);
