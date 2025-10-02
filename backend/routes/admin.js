const express = require('express');
const jwt = require('jsonwebtoken');
const Feedback = require('../models/Feedback');
const analyzeSentiment = require('../utils/sentimentAnalysis');

const router = express.Router();

const JWT_SECRET = 'your_jwt_secret_key';

// Middleware to verify token
function authMiddleware(req, res, next) { 
  const token = req.headers['authorization'];
  if (!token) return res.status(401).json({ message: 'No token provided' });

  jwt.verify(token.split(' ')[1], JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ message: 'Invalid token' });
    req.user = decoded;
    next();
  });
}

// Submit feedback
router.post('/', authMiddleware, async (req, res) => {
  const { rating, comment } = req.body;
  if (!rating || !comment) return res.status(400).json({ message: 'Please provide rating and comment' });

  try {
    const sentiment = analyzeSentiment(comment);
    const feedback = new Feedback({
      userId: req.user.id,
      rating,
      comment,
      sentiment,
    });
    await feedback.save();
    res.status(201).json({ message: 'Feedback submitted', sentiment });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;