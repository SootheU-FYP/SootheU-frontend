import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { MessagesController } from '../controller/messagesController';
import { useAuth } from '../../../context/AuthContext';
import { getApiErrorMessage } from '../../../utils/errorHandler';

const MessagesContext = createContext(null);

export const useMessages = () => {
  const context = useContext(MessagesContext);
  if (!context) {
    throw new Error('useMessages must be used within MessagesProvider');
  }
  return context;
};

export const MessagesProvider = ({ children }) => {
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);

  const loadConversations = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await MessagesController.getConversations();
      setConversations(data);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to load conversations'));
    } finally {
      setLoading(false);
    }
  }, []);

  const selectConversation = useCallback(async (conversationId) => {
    setActiveConversationId(conversationId);
    setLoading(true);
    setError(null);
    try {
      const history = await MessagesController.getMessageHistory(conversationId);
      setMessages(history.messages || []);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to load messages'));
      setMessages([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const sendMessage = useCallback(
    async (text) => {
      if (!text.trim() || !activeConversationId) return;

      setSending(true);
      try {
        const result = await MessagesController.sendMessage({
          conversation_id: activeConversationId,
          text: text.trim(),
        });
        if (result.message) {
          setMessages((prev) => [...prev, result.message]);
        }
        await loadConversations();
        return result;
      } catch (err) {
        setError(getApiErrorMessage(err, 'Failed to send message'));
        throw err;
      } finally {
        setSending(false);
      }
    },
    [activeConversationId, loadConversations]
  );

  const isOwnMessage = useCallback(
    (senderId) => user && senderId === user.id,
    [user]
  );

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  const value = {
    conversations,
    activeConversationId,
    messages,
    loading,
    sending,
    error,
    loadConversations,
    selectConversation,
    sendMessage,
    isOwnMessage,
    setActiveConversationId,
  };

  return <MessagesContext.Provider value={value}>{children}</MessagesContext.Provider>;
};
