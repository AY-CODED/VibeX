const User = require('../models/User');
exports.getUserProfile = async (req, res) => { const u = await User.findById(req.params.id).populate('followers following'); res.json(u); };
exports.updateVibe = async (req, res) => { const u = await User.findById(req.user._id); u.currentVibe = req.body.vibe; await u.save(); res.json(u); };
exports.followUser = async (req, res) => {
  await User.findByIdAndUpdate(req.user._id, { $addToSet: { following: req.params.id } });
  await User.findByIdAndUpdate(req.params.id, { $addToSet: { followers: req.user._id } });
  res.json({ ok: true });
};
exports.unfollowUser = async (req, res) => {
  await User.findByIdAndUpdate(req.user._id, { $pull: { following: req.params.id } });
  await User.findByIdAndUpdate(req.params.id, { $pull: { followers: req.user._id } });
  res.json({ ok: true });
};
