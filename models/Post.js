const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  user: { type: String, required: true },
  videoUrl: { type: String, required: true },
  story: { type: String, required: true },
  schemes: [{ type: String }],
  likes: { type: Number, default: 0 },
  comments: [{ user: String, text: String }]
}, { timestamps: true });

module.exports = mongoose.model('Post', postSchema);
