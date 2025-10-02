
const fs = require('fs');
const csv = require('csv-parser');
const mongoose = require('mongoose');
const EmotionData = require('./models/EmotionData');

mongoose.connect('mongodb://localhost:27017/react_ai_test')
  .then(() => {
    console.log('MongoDB connected');
    importCSV();
  })
  .catch(console.error);

function importCSV() {
  const results = [];

  fs.createReadStream('EmotionDetection.csv')
    .pipe(csv())
    .on('data', (row) => {
      // Map CSV keys to match schema
      const text = row.text || row.Text;
      const emotion = row.emotion || row.Emotion;

      if (text && emotion) {
        results.push({ text, emotion });
      } else {
        console.warn('Skipping row with missing values:', row);
      }
    })
    .on('end', async () => {
      try {
        await EmotionData.deleteMany({}); // clear old data
        await EmotionData.insertMany(results);
        console.log(`CSV data imported successfully (${results.length} records)`);
        process.exit(0);
      } catch (err) {
        console.error('Error inserting data:', err.message);
        process.exit(1);
      }
    });
}
