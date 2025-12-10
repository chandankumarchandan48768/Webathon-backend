const express = require('express');
const router = express.Router();

// GET /api/posts - fetch all posts
router.get('/', async (req, res) => {
  try {
    const posts = await require('../models/Post').find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch posts' });
  }
});

// POST /api/posts/like/:id
router.post('/like/:id', async (req, res) => {
  try {
    const Post = require('../models/Post');
    const post = await Post.findById(req.params.id);
    if (post) {
      post.likes += 1;
      await post.save();
      res.json({ success: true, likes: post.likes });
    } else {
      res.status(404).json({ error: 'Post not found' });
    }
  } catch (err) {
    res.status(500).json({ error: 'Like failed' });
  }
});

module.exports = router;
