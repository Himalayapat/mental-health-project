const User = require('../models/User');
const MoodLog = require('../models/MoodLog');
const JournalEntry = require('../models/JournalEntry');

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
const getUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-passwordHash');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all mood logs
// @route   GET /api/admin/moods
// @access  Private/Admin
const getAllMoodLogs = async (req, res) => {
  try {
    const moods = await MoodLog.find({}).populate('user', 'name email');
    res.json(moods);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get high risk emergency alerts
// @route   GET /api/admin/alerts
// @access  Private/Admin
const getEmergencyAlerts = async (req, res) => {
  try {
    const highRiskJournals = await JournalEntry.find({ 
      'sentimentAnalysis.riskLevel': { $in: ['High', 'Critical'] } 
    }).populate('user', 'name email emergencyContact');
    
    res.json(highRiskJournals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getUsers,
  getAllMoodLogs,
  getEmergencyAlerts
};
