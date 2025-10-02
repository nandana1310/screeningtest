const express = require('express');
const Feedback = require('../models/Feedback');

const router = express.Router();

// Static admin credentials
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'admin123';

// Admin login (simple, no token for demo)
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    res.json({ message: 'Admin authenticated' });
  } else {
    res.status(401).json({ message: 'Invalid admin credentials' });
  }
});

// Get feedback summary with sentiment counts
router.get('/dashboard', async (req, res) => {
  try {
    const feedbacks = await Feedback.find();

    const summary = {
      totalFeedbacks: feedbacks.length,
      positive: feedbacks.filter(f => f.sentiment === 'positive').length,
      negative: feedbacks.filter(f => f.sentiment === 'negative').length,
      neutral: feedbacks.filter(f => f.sentiment === 'neutral').length,
    };

    res.json({ summary, feedbacks });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;