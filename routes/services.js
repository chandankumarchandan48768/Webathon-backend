const express = require('express');
const mongoose = require('mongoose');  // ✅ ADDED THIS LINE!
const jwt = require('jsonwebtoken');
const Booking = require('../models/Booking');
const router = express.Router();

// Middleware to verify JWT
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) return res.status(401).json({ error: 'Access denied' });
  
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid token' });
    req.user = user;
    next();
  });
};

// ✅ NOW WORKS: Use globally loaded model
const Service = mongoose.model('Service');

// ✅ ROLE-BASED SERVICES
router.get('/', authenticateToken, async (req, res) => {
  try {
    let services;
    
    if (req.user.role === 'provider') {
      // PROVIDER: Show ONLY their own services
      services = await Service.find({ 
        provider: req.user.userId, 
        available: true 
      }).populate('provider', 'name phone');
      console.log(`🚚 Provider ${req.user.userId} sees ${services.length} own services`);
    } else {
      // CUSTOMER: Show ALL available services
      services = await Service.find({ available: true })
        .populate('provider', 'name phone')
        .sort({ createdAt: -1 });
      console.log(`👤 Customer sees ${services.length} total services`);
    }
    
    res.json(services);
  } catch (err) {
    console.error('Services GET error:', err);
    res.status(500).json({ error: err.message });
  }
});

// POST new service (PROVIDERS ONLY)
router.post('/', authenticateToken, async (req, res) => {
  if (req.user.role !== 'provider') {
    return res.status(403).json({ error: 'Providers only' });
  }
  try {
    const service = new Service({ 
      ...req.body, 
      provider: req.user.userId,
      available: true  // ✅ Default available
    });
    await service.save();
    console.log('✅ New service added:', service.title);
    res.status(201).json(service);
  } catch (err) {
    console.error('Service POST error:', err);
    res.status(500).json({ error: err.message });
  }
});

// CREATE BOOKING (CUSTOMERS ONLY)
router.post('/book', authenticateToken, async (req, res) => {
  if (req.user.role !== 'customer') {
    return res.status(403).json({ error: 'Customers only' });
  }
  
  try {
    const { serviceId, deliveryDate, notes } = req.body;
    const service = await Service.findById(serviceId).populate('provider');
    
    if (!service || !service.available) {
      return res.status(400).json({ error: 'Service not available' });
    }
    
    const booking = new Booking({
      service: serviceId,
      customer: req.user.userId,
      provider: service.provider._id,
      totalPrice: service.price,
      deliveryDate: new Date(deliveryDate),
      status: 'pending',  // ✅ Default status
      notes: notes || ''
    });
    
    await booking.save();
    console.log('✅ Booking created:', service.title);
    res.status(201).json(booking);
  } catch (err) {
    console.error('Booking error:', err);
    res.status(500).json({ error: err.message });
  }
});

// GET bookings for user (PROVIDER or CUSTOMER)
router.get('/bookings', authenticateToken, async (req, res) => {
  try {
    const match = { 
      $or: [{ customer: req.user.userId }, { provider: req.user.userId }]
    };
    
    const bookings = await Booking.find(match)
      .populate('service', 'title price description')
      .populate('customer', 'name phone')
      .populate('provider', 'name phone')
      .sort({ createdAt: -1 });
    
    res.json(bookings);
  } catch (err) {
    console.error('Bookings GET error:', err);
    res.status(500).json({ error: err.message });
  }
});

// UPDATE booking status (PROVIDERS ONLY)
router.patch('/bookings/:id', authenticateToken, async (req, res) => {
  if (req.user.role !== 'provider') {
    return res.status(403).json({ error: 'Providers only' });
  }
  
  try {
    const booking = await Booking.findById(req.params.id).populate('provider');
    
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    
    if (booking.provider._id.toString() !== req.user.userId) {
      return res.status(403).json({ error: 'Not your booking' });
    }
    
    booking.status = req.body.status;
    await booking.save();
    console.log(`✅ Booking ${req.body.status}:`, booking.service?.title);
    res.json(booking);
  } catch (err) {
    console.error('Booking PATCH error:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
