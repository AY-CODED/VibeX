const Post = require('../models/Post');
exports.createPost = async (req, res) => {
  const p = await Post.create({ ...req.body, user: req.user._id, vibe: req.user.currentVibe });
  res.status(201).json(await Post.findById(p._id).populate('user'));
};
exports.getFeed = async (req, res) => res.json(await Post.find().populate('user comments.user').sort({ createdAt: -1 }));
exports.getUserPosts = async (req, res) => res.json(await Post.find({ user: req.params.id }).populate('user').sort({ createdAt: -1 }));
exports.likePost = async (req, res) => {
  const p = await Post.findById(req.params.id);
  if (p.likes.includes(req.user._id)) p.likes = p.likes.filter(id => !id.equals(req.user._id)); else p.likes.push(req.user._id);
  await p.save(); res.json(p.likes);
};
exports.addComment = async (req, res) => {
  const p = await Post.findById(req.params.id); p.comments.push({ user: req.user._id, content: req.body.content });
  await p.save(); res.json((await Post.findById(p._id).populate('comments.user')).comments);
};
