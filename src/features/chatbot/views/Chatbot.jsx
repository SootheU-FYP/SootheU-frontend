import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Send, Plus, User, Sparkles } from 'lucide-react';
import AppNavbar from '../../../components/AppNavbar';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { ScrollArea } from '../../../components/ui/scroll-area';
import ChatbotController from '../controller/Chatbot.controller';

export default function Chatbot() {
  const bottomRef = useRef(null);

  // Session state
  const [chatHistory, setChatHistory] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [sessionId, setSessionId] = useState(null);

  // Message state
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hi! I am SootheU. How are you feeling today?' },
  ]);
  const [input, setInput] = useState('');

  // UI state
  const [loading, setLoading] = useState(false);
  const [loadingSessions, setLoadingSessions] = useState(false);
  const [loadingMessages, setLoadingMessages] = useState(false);

  // Load all sessions when the page opens
  useEffect(() => {
    const loadSessions = async () => {
      try {
        setLoadingSessions(true);

        const sessions = await ChatbotController.getSessions();
        setChatHistory(sessions);

        // Auto-select the most recent session if available
        if (sessions.length > 0) {
          const firstSession = sessions[0];
          setActiveChatId(firstSession.id);
          setSessionId(firstSession.id);
        }
      } catch (error) {
        console.error('Failed to load sessions:', error);
      } finally {
        setLoadingSessions(false);
      }
    };

    loadSessions();
  }, []);

  // Load messages whenever the active session changes
  useEffect(() => {
    const loadSessionMessages = async () => {
      if (!activeChatId) return;

      try {
        setLoadingMessages(true);

        const data = await ChatbotController.getSessionDetail(activeChatId);

        // Convert backend messages into frontend message objects
        const formattedMessages = data.messages.map((msg) => ({
          sender: msg.sender === 'client' ? 'user' : 'bot',
          text: msg.content,
          id: msg.id,
          createdAt: msg.created_at,
          emotionAnalysis: msg.emotion_analysis,
        }));

        setMessages(formattedMessages);
        setSessionId(data.session_id);
      } catch (error) {
        console.error('Failed to load session messages:', error);
      } finally {
        setLoadingMessages(false);
      }
    };

    loadSessionMessages();
  }, [activeChatId]);

  // Keep scroll pinned to bottom when messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setLoading(true);

    // Optimistic UI update: show the user message immediately
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: userMessage },
      { sender: 'bot', text: 'Thinking...' },
    ]);

    try {
      // Single backend call that does analysis + CBT response
      const data = await ChatbotController.sendMessage(userMessage, sessionId);

      // Update session state if backend created a new session
      setSessionId(data.session_id);
      setActiveChatId(data.session_id);

      // Refresh sidebar sessions so new conversation appears
      const updatedSessions = await ChatbotController.getSessions();
      setChatHistory(updatedSessions);

      // Replace the "Thinking..." placeholder with the real assistant reply
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          sender: 'bot',
          text: data.assistant_message.content,
        };
        return updated;
      });
    } catch (error) {
      console.error('Failed to send message:', error);

      // Replace placeholder with error text
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          sender: 'bot',
          text: 'System error. Please try again.',
        };
        return updated;
      });
    } finally {
      setLoading(false);
    }
  };

  const startNewChat = () => {
    // Reset to a fresh local chat state
    setActiveChatId(null);
    setSessionId(null);
    setMessages([{ sender: 'bot', text: 'Hi! I am SootheU. How are you feeling today?' }]);
  };

  return (
    <div className="max-h-screen gradient-soft relative">
      <AppNavbar />

      <div className="flex h-[calc(100vh-80px)] mt-[72px]">
        <aside className="hidden lg:flex w-72 flex-col border-r border-border/50 bg-background/50 backdrop-blur-sm mt-5">
          <div className="p-4">
            <Button variant="lavender" className="w-full" onClick={startNewChat}>
              <Plus className="w-4 h-4 mr-2" />
              New Chat
            </Button>
          </div>

          <div className="px-4 py-2">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Conversations
            </p>
          </div>

          <ScrollArea className="flex-1 px-2">
            <nav className="space-y-1">
              {loadingSessions ? (
                <div className="px-4 py-3 text-sm text-muted-foreground">Loading sessions...</div>
              ) : chatHistory.length === 0 ? (
                <div className="px-4 py-3 text-sm text-muted-foreground">No conversations yet.</div>
              ) : (
                chatHistory.map((chat) => (
                  <button
                    key={chat.id}
                    onClick={() => setActiveChatId(chat.id)}
                    className={`w-full rounded-xl px-4 py-3 text-left text-sm font-medium transition-all flex items-center gap-3 ${
                      activeChatId === chat.id
                        ? 'bg-primary/10 text-primary'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4" />
                    {chat.title || 'New Conversation'}
                  </button>
                ))
              )}
            </nav>
          </ScrollArea>
        </aside>

        <div className="flex flex-1 flex-col">
          <ScrollArea className="flex-1 px-4 py-8">
            <div className="mx-auto max-w-2xl space-y-6">
              {loadingMessages ? (
                <div className="text-sm text-muted-foreground">Loading messages...</div>
              ) : (
                messages.map((msg, i) => (
                  <motion.div
                    key={msg.id || i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className={`flex gap-4 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
                  >
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${
                        msg.sender === 'user' ? 'bg-primary/10' : 'gradient-lavender'
                      }`}
                    >
                      {msg.sender === 'user' ? (
                        <User className="w-4 h-4 text-primary" />
                      ) : (
                        <Sparkles className="w-4 h-4 text-primary-foreground" />
                      )}
                    </div>

                    <div
                      className={`rounded-2xl px-4 py-3 text-sm shadow-soft max-w-[80%] ${
                        msg.sender === 'user'
                          ? 'bg-primary text-primary-foreground rounded-tr-sm'
                          : 'bg-card text-foreground rounded-tl-sm border border-border/50'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))
              )}

              <div ref={bottomRef} />
            </div>
          </ScrollArea>

          <footer className="border-t border-border/50 bg-background/50 backdrop-blur-sm px-6 py-4">
            <div className="mx-auto flex max-w-2xl items-center gap-3">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Message SootheU..."
                className="flex-1"
                disabled={loading}
              />
              <Button variant="lavender" onClick={sendMessage} disabled={loading}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </footer>
        </div>
      </div>

      <img
        src="avatar4.png"
        alt="avatar"
        className="absolute w-[45%] h-[50%] left-5 bottom-14 md:left-44 md:bottom-14 md:w-[30%] md:h-[80%]"
      />
    </div>
  );
}
