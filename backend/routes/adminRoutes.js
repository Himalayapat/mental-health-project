const express = require('express');
const router = express.Router();
const { getUsers, getAllMoodLogs, getEmergencyAlerts } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/users', protect, admin, getUsers);
router.get('/moods', protect, admin, getAllMoodLogs);
router.get('/alerts', protect, admin, getEmergencyAlerts);

module.exports = router;
