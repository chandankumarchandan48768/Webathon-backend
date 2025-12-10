const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

const Service = mongoose.model('Service');

// ✅ PUBLIC: ALL available services (for customers)
router.get('/', async (req, res) => {
  try {
    const services = await Service.find({ available: true })
      .populate('provider', 'name phone')
      .sort({ createdAt: -1 });
    console.log(`�� Public services returned: ${services.length}`);
    res.json(services);
  } catch (err) {
    console.error('Public services error:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
