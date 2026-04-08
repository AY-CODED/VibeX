const User = require('../models/User');
const { z } = require('zod');
exports.getUserProfile = async (req, res) => {
  try { const user = await User.findById(req.params.id).select('-password').populate('followers following', 'username profilePicture'); if (!user) return res.status(404).json({ message: 'User not found' }); res.json(user); }
  catch (error) { res.status(500).json({ message: 'Server error' }); }
};
exports.updateVibe = async (req, res) => {
  try { const { vibe } = z.object({ vibe: z.string().min(1) }).parse(req.body); const user = await User.findById(req.user._id); user.currentVibe = vibe; await user.save(); res.json({ currentVibe: user.currentVibe }); }
  catch (error) { res.status(400).json({ message: error.message }); }
};
exports.followUser = async (req, res) => {
  try {
    const userToFollow = await User.findById(req.params.id); const currentUser = await User.findById(req.user._id);
    if (!userToFollow || userToFollow._id.equals(currentUser._id) || currentUser.following.includes(userToFollow._id)) return res.status(400).json({ message: 'Cannot follow' });
    currentUser.following.push(userToFollow._id); userToFollow.followers.push(currentUser._id);
    await currentUser.save(); await userToFollow.save(); res.json({ message: 'Followed' });
  } catch (error) { res.status(500).json({ message: 'Server error' }); }
};
exports.unfollowUser = async (req, res) => {
  try {
    const userToUnfollow = await User.findById(req.params.id); const currentUser = await User.findById(req.user._id);
    currentUser.following = currentUser.following.filter(id => !id.equals(userToUnfollow._id));
    userToUnfollow.followers = userToUnfollow.followers.filter(id => !id.equals(currentUser._id));
    await currentUser.save(); await userToUnfollow.save(); res.json({ message: 'Unfollowed' });
  } catch (error) { res.status(500).json({ message: 'Server error' }); }
};
