const ChatHistory = require('../models/ChatHistory');
const { getChatbotResponse } = require('../utils/openaiService');

// @desc    Send a message to the chatbot
// @route   POST /api/chat
// @access  Private
const sendMessageToChatbot = async (req, res) => {
  try {
    const { message } = req.body;

    // Fetch user's existing chat history for the day, or create new
    const startOfDay = new Date();
    startOfDay.setHours(0,0,0,0);
    const endOfDay = new Date();
    endOfDay.setHours(23,59,59,999);

    let chatSession = await ChatHistory.findOne({
      user: req.user._id,
      sessionDate: { $gte: startOfDay, $lt: endOfDay }
    });

    if (!chatSession) {
      chatSession = new ChatHistory({
        user: req.user._id,
        messages: []
      });
    }

    // Add user message to session
    chatSession.messages.push({ role: 'user', content: message });
    
    // Get prior context (limiting to last 10 messages for token efficiency)
    const contextMessages = chatSession.messages.slice(-10).map(m => ({ role: m.role, content: m.content }));
    
    // Call OpenAI
    const aiResponseContent = await getChatbotResponse(contextMessages);

    // Add Assistant response to session
    chatSession.messages.push({ role: 'assistant', content: aiResponseContent });
    
    await chatSession.save();

    res.status(200).json({ reply: aiResponseContent });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get chat session history for user 
// @route   GET /api/chat/history
// @access  Private
const getChatHistory = async (req, res) => {
  try {
    const chatSessions = await ChatHistory.find({ user: req.user._id }).sort({ sessionDate: -1 });
    res.json(chatSessions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}


module.exports = {
  sendMessageToChatbot,
  getChatHistory
};
