const express = require('express');
const router = express.Router();
const { sendMessageToChatbot, getChatHistory } = require('../controllers/chatController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, sendMessageToChatbot);
router.get('/history', protect, getChatHistory);

module.exports = router;
