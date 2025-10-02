const mongoose = require('mongoose');

const EmotionDataSchema = new mongoose.Schema({
  text: { type: String, required: true },
  emotion: { type: String, required: true }
});

module.exports = mongoose.model('EmotionData', EmotionDataSchema);