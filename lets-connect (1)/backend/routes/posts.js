const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Post = require('../models/Post');
const User = require('../models/User');

// Create post
router.post('/', auth, async (req,res)=>{
  try{
    const user = await User.findById(req.user.id).select('-password');
    const newPost = new Post({ text: req.body.text, user: user.id });
    const post = await newPost.save();
    res.json(post);
  }catch(err){ console.error(err); res.status(500).send('Server error'); }
});

// Get all posts
router.get('/', async (req,res)=>{
  try{
    const posts = await Post.find().sort({ createdAt: -1 }).populate('user','name');
    res.json(posts);
  }catch(err){ console.error(err); res.status(500).send('Server error'); }
});

// Like/unlike
router.put('/like/:id', auth, async (req,res)=>{
  try{
    const post = await Post.findById(req.params.id);
    if(!post) return res.status(404).json({ msg: 'Post not found' });
    const idx = post.likes.findIndex(l => l.toString() === req.user.id);
    if(idx === -1) post.likes.push(req.user.id); else post.likes.splice(idx,1);
    await post.save();
    res.json(post);
  }catch(err){ console.error(err); res.status(500).send('Server error'); }
});

module.exports = router;
