const mongoose = require('mongoose');

const moodLogSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  mood: {
    type: String,
    enum: ['Happy', 'Sad', 'Anxious', 'Depressed', 'Neutral'],
    required: true,
  },
  stressLevel: {
    type: Number,
    min: 1,
    max: 10,
    required: true,
  },
  notes: {
    type: String,
  },
}, { timestamps: true });

const MoodLog = mongoose.model('MoodLog', moodLogSchema);
module.exports = MoodLog;
