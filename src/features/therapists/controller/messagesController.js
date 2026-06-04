import { messagesApi } from '../api/messagesApi';

export class MessagesController {
  static async getConversations() {
    const response = await messagesApi.getConversations();
    return response.data?.data || [];
  }

  static async getMessageHistory(conversationId, limit = 50, offset = 0) {
    return messagesApi.getMessageHistory(conversationId, limit, offset);
  }

  static async sendMessage(payload) {
    return messagesApi.sendMessage(payload);
  }

  static async undoMessage(messageId) {
    return messagesApi.undoMessage(messageId);
  }

  static async markConversationRead(conversationId) {
    return messagesApi.markConversationRead(conversationId);
  }
}
