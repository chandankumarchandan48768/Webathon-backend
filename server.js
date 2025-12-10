const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');  // ✅ FIXED
require('dotenv').config();

const app = express();

// ✅ FIXED CORS - Allows Vite + React
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],  // Vite + CRA
  credentials: true
}));
app.use(express.json());

// ✅ LOAD MODELS FIRST (CRITICAL)
require('./models/User');
require('./models/Service');
require('./models/Booking');
require('./models/Post');  // ✅ AgriSakhi

// ✅ FIXED: Webothan DB + Port 4000
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/Webothan')
  .then(() => console.log('✅ MongoDB connected - Webothan DB'))
  .catch(err => console.log('❌ MongoDB Error:', err));

app.get('/', (req, res) => res.send('🚜 AgriSakhi + Logistics API | Port 4000 | Posts + Auth Ready'));

// ✅ ROUTES
app.use('/api/auth', require('./routes/auth'));
app.use('/api/posts', require('./routes/posts'));
app.use('/api/services/public', require('./routes/services-public'));
app.use('/api/services', require('./routes/services'));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Server on port ${PORT} ✅ AgriSakhi + Logistics Ready!`));
