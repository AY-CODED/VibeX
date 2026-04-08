const Post = require('../models/Post');
const User = require('../models/User');
const { z } = require('zod');
exports.createPost = async (req, res) => {
  try {
    const { content, image } = z.object({ content: z.string().min(1).max(280), image: z.string().url().optional().nullable() }).parse(req.body);
    const post = await Post.create({ user: req.user._id, content, image: image || null, vibe: req.user.currentVibe });
    res.status(201).json(await Post.findById(post._id).populate('user', 'username profilePicture currentVibe'));
  } catch (error) { res.status(400).json({ message: error.message }); }
};
exports.getFeed = async (req, res) => res.json(await Post.find().populate('user', 'username profilePicture currentVibe').populate('comments.user', 'username profilePicture').sort({ createdAt: -1 }));
exports.getUserPosts = async (req, res) => res.json(await Post.find({ user: req.params.id }).populate('user', 'username profilePicture currentVibe').populate('comments.user', 'username profilePicture').sort({ createdAt: -1 }));
exports.likePost = async (req, res) => {
  const post = await Post.findById(req.params.id); if (!post) return res.status(404).json({ message: 'Post not found' });
  if (post.likes.includes(req.user._id)) post.likes = post.likes.filter(id => !id.equals(req.user._id)); else post.likes.push(req.user._id);
  await post.save(); res.json(post.likes);
};
exports.addComment = async (req, res) => {
  try {
    const { content } = z.object({ content: z.string().min(1).max(500) }).parse(req.body);
    const post = await Post.findById(req.params.id); if (!post) return res.status(404).json({ message: 'Post not found' });
    post.comments.push({ user: req.user._id, content }); await post.save();
    res.status(201).json((await Post.findById(post._id).populate('comments.user', 'username profilePicture')).comments);
  } catch (error) { res.status(400).json({ message: error.message }); }
};
