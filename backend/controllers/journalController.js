const JournalEntry = require('../models/JournalEntry');
const { analyzeSentimentAndRisk } = require('../utils/openaiService');

// @desc    Create a journal entry and trigger sentiment analysis
// @route   POST /api/journal
// @access  Private
const createJournalEntry = async (req, res) => {
  try {
    const { title, content } = req.body;

    // Analyze text via OpenAI
    const analysis = await analyzeSentimentAndRisk(content);

    const journalEntry = new JournalEntry({
      user: req.user._id,
      title,
      content,
      sentimentAnalysis: analysis
    });

    const createdEntry = await journalEntry.save();
    
    // In a real app, if analysis.riskLevel === 'High', trigger an email or SMS alert here.

    res.status(201).json(createdEntry);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all journal entries for a user
// @route   GET /api/journal
// @access  Private
const getJournalEntries = async (req, res) => {
  try {
    const entries = await JournalEntry.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get a specific journal entry
// @route   GET /api/journal/:id
// @access  Private
const getJournalEntryById = async (req, res) => {
  try {
    const entry = await JournalEntry.findById(req.params.id);
    
    if (entry && entry.user.toString() === req.user._id.toString()) {
      res.json(entry);
    } else {
      res.status(404).json({ message: 'Journal entry not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createJournalEntry,
  getJournalEntries,
  getJournalEntryById
};
