const express = require('express');
const router = express.Router();
const { createMoodLog, getMoodLogs } = require('../controllers/moodController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createMoodLog)
  .get(protect, getMoodLogs);

module.exports = router;
