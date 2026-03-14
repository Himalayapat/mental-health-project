const MoodLog = require('../models/MoodLog');

// @desc    Create new mood log
// @route   POST /api/mood
// @access  Private
const createMoodLog = async (req, res) => {
  try {
    const { mood, stressLevel, notes } = req.body;

    const moodLog = new MoodLog({
      user: req.user._id,
      mood,
      stressLevel,
      notes,
    });

    const createdMoodLog = await moodLog.save();
    res.status(201).json(createdMoodLog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user mood logs
// @route   GET /api/mood
// @access  Private
const getMoodLogs = async (req, res) => {
  try {
    // Optionally add pagination or date filtering here
    const moodLogs = await MoodLog.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(moodLogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createMoodLog,
  getMoodLogs,
};
