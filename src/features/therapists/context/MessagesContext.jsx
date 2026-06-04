// import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
// import { clientMessagesApi } from '../../Messages/api/messagesApi';
// import { messagesApi as therapistMessagesApi } from '../api/messagesApi';
// import { useAuth } from '../../../context/AuthContext';
// import { getApiErrorMessage } from '../../../utils/errorHandler';

// const MessagesContext = createContext(null);

// export const useMessages = () => {
//   const context = useContext(MessagesContext);
//   if (!context) {
//     throw new Error('useMessages must be used within MessagesProvider');
//   }
//   return context;
// };

// export const MessagesProvider = ({ children }) => {
//   const { user, isTherapist } = useAuth();
//   const [conversations, setConversations] = useState([]);
//   const [activeConversationId, setActiveConversationId] = useState(null);
//   const [messages, setMessages] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [sending, setSending] = useState(false);
//   const [error, setError] = useState(null);

//   const loadConversations = useCallback(async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const data = await (isTherapist ? therapistMessagesApi.getConversations() : clientMessagesApi.getConversations());
//       // API wrappers return { data: ... } in therapist client; normalize
//       const convs = data?.data || data || [];
//       setConversations(convs);
//     } catch (err) {
//       setError(getApiErrorMessage(err, 'Failed to load conversations'));
//     } finally {
//       setLoading(false);
//     }
//   }, [isTherapist]);

//   const selectConversation = useCallback(async (conversationId) => {
//     setActiveConversationId(conversationId);
//     setLoading(true);
//     setError(null);
//     try {
//       const history = await (isTherapist
//         ? therapistMessagesApi.getMessageHistory(conversationId)
//         : clientMessagesApi.getMessageHistory(conversationId));
//       const msgs = history?.messages || history?.data || [];
//       setMessages(msgs);
//     } catch (err) {
//       setError(getApiErrorMessage(err, 'Failed to load messages'));
//       setMessages([]);
//     } finally {
//       setLoading(false);
//     }
//   }, [isTherapist]);

//   const sendMessage = useCallback(
//     async (text) => {
//       if (!text.trim() || !activeConversationId) return;

//       setSending(true);
//       try {
//         const payload = { conversation_id: activeConversationId, text: text.trim() };
//         const result = await (isTherapist
//           ? therapistMessagesApi.sendMessage(payload)
//           : clientMessagesApi.sendMessage(payload));
//         if (result.message) {
//           setMessages((prev) => [...prev, result.message]);
//         }
//         await loadConversations();
//         return result;
//       } catch (err) {
//         setError(getApiErrorMessage(err, 'Failed to send message'));
//         throw err;
//       } finally {
//         setSending(false);
//       }
//     },
//     [activeConversationId, loadConversations, isTherapist]
//   );

//   const isOwnMessage = useCallback(
//     (senderId) => user && senderId === user.id,
//     [user]
//   );

//   useEffect(() => {
//     loadConversations();
//   }, [loadConversations]);

//   const value = {
//     conversations,
//     activeConversationId,
//     messages,
//     loading,
//     sending,
//     error,
//     loadConversations,
//     selectConversation,
//     sendMessage,
//     isOwnMessage,
//     setActiveConversationId,
//   };

//   return <MessagesContext.Provider value={value}>{children}</MessagesContext.Provider>;
// };

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { messagesApi as therapistMessagesApi,  clientMessagesApi} from '../api/messagesApi';
// import { clientMessagesApi } from '../../Messages/api/messagesApi';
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
  const { user, isTherapist } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);

  // Choose the correct API based on role
  const api = isTherapist ? therapistMessagesApi : clientMessagesApi;

  const loadConversations = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getConversations();
      // Normalize response - API returns { data: [...] }
      const convs = data?.data || data || [];
      setConversations(convs);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to load conversations'));
    } finally {
      setLoading(false);
    }
  }, [api]);

  const selectConversation = useCallback(async (conversationId) => {
    setActiveConversationId(conversationId);
    setLoading(true);
    setError(null);
    try {
      const history = await api.getMessageHistory(conversationId);
      // Normalize response
      const msgs = history?.messages || history?.data || [];
      setMessages(msgs);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to load messages'));
      setMessages([]);
    } finally {
      setLoading(false);
    }
  }, [api]);

  const sendMessage = useCallback(
    async (text) => {
      if (!text.trim() || !activeConversationId) return;

      setSending(true);
      try {
        const payload = { conversation_id: activeConversationId, text: text.trim() };
        const result = await api.sendMessage(payload);
        
        // Add the new message to the list
        if (result.message) {
          setMessages((prev) => [...prev, result.message]);
        }
        
        // Refresh conversations to update unread counts
        await loadConversations();
        return result;
      } catch (err) {
        setError(getApiErrorMessage(err, 'Failed to send message'));
        throw err;
      } finally {
        setSending(false);
      }
    },
    [activeConversationId, loadConversations, api]
  );

  const undoMessage = useCallback(async (messageId) => {
    try {
      await api.undoMessage(messageId);
      // Remove the message from the list
      setMessages((prev) => prev.filter((msg) => msg.id !== messageId));
      await loadConversations();
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to undo message'));
    }
  }, [api, loadConversations]);

  const markConversationRead = useCallback(async (conversationId) => {
    try {
      await api.markConversationRead(conversationId);
      await loadConversations();
    } catch (err) {
      console.error('Failed to mark conversation as read:', err);
    }
  }, [api, loadConversations]);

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
    isTherapist,
    loadConversations,
    selectConversation,
    sendMessage,
    undoMessage,
    markConversationRead,
    isOwnMessage,
    setActiveConversationId,
  };

  return <MessagesContext.Provider value={value}>{children}</MessagesContext.Provider>;
};