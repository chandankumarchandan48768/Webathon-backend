const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  provider: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  category: { type: String, enum: ['transport', 'warehousing', 'packaging', 'delivery'], default: 'transport' },
  available: { type: Boolean, default: true },
  location: String
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema);
