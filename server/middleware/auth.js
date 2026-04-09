const jwt = require('jsonwebtoken');
const User = require('../models/User');
exports.protect = async (req, res, next) => {
  let token = req.cookies.token; if (!token) return res.status(401).json({ message: 'No token' });
  try { const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret'); req.user = await User.findById(decoded.id).select('-password'); next(); }
  catch (e) { res.status(401).json({ message: 'Invalid token' }); }
};
