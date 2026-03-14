const express = require('express');
const router = express.Router();
const {
  createJournalEntry,
  getJournalEntries,
  getJournalEntryById
} = require('../controllers/journalController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createJournalEntry)
  .get(protect, getJournalEntries);

router.route('/:id')
  .get(protect, getJournalEntryById);

module.exports = router;
