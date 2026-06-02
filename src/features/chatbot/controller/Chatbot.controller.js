import API from '../../../utils/API';

const ChatbotController = {
  // Get all chat sessions for the logged-in client
  async getSessions() {
    const response = await API.get('/chatbot/sessions/');
    return response.data;
  },

  // Get all messages for a single session
  async getSessionDetail(sessionId) {
    const response = await API.get(`/chatbot/sessions/${sessionId}/`);
    return response.data;
  },

  // Send a message to the main chat endpoint
  async sendMessage(message, sessionId = null) {
    const payload = {
      message,
    };

    // Important: only include session_id when it actually exists
    if (sessionId) {
      payload.session_id = sessionId;
    }

    const response = await API.post('/chatbot/chat/', payload);
    return response.data;
  },
};

export default ChatbotController;
