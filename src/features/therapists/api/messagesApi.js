import API from '../../../utils/API';

export const messagesApi = {
  getConversations: () => API.get('/therapist/messages/').then((r) => r.data),
  getMessageHistory: (conversationId, limit = 50, offset = 0) =>
    API.get(`/therapist/messages/history/${conversationId}/`, { params: { limit, offset } }).then((r) => r.data),
  sendMessage: (payload) => API.post('/therapist/messages/send/', payload).then((r) => r.data),
  undoMessage: (messageId) => API.post(`/therapist/messages/undo/${messageId}/`).then((r) => r.data),
  markConversationRead: (conversationId) =>
    API.post(`/therapist/messages/read/${conversationId}/`).then((r) => r.data),
  getSocketToken: (conversationId) =>
    API.get(`/therapist/messages/socket-token/${conversationId}/`).then((r) => r.data),
};

export const clientMessagesApi = {
  getConversations: () => API.get('/messages/').then((r) => r.data),
  getMessageHistory: (conversationId, limit = 50, offset = 0) =>
    API.get(`/messages/history/${conversationId}/`, { params: { limit, offset } }).then((r) => r.data),
  sendMessage: (payload) => API.post('/messages/send/', payload).then((r) => r.data),
  undoMessage: (messageId) => API.post(`/messages/undo/${messageId}/`).then((r) => r.data),
  markConversationRead: (conversationId) =>
    API.post(`/messages/read/${conversationId}/`).then((r) => r.data),
  getSocketToken: (conversationId) => API.get(`/messages/socket-token/${conversationId}/`).then((r) => r.data),
};
