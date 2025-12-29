import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Send, Plus, User, Sparkles } from 'lucide-react';
import AppNavbar from '../../../components/AppNavbar';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { ScrollArea } from '../../../components/ui/scroll-area';

export default function Chatbot() {
  const DUMMY_CHAT_HISTORY = [
    { id: 1, title: 'Coping with Feeling Down' },
    { id: 2, title: 'Anxiety at Night' },
  ];

  const [chatHistory, setChatHistory] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hi! I am SootheU. How are you feeling today?' },
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    setChatHistory(DUMMY_CHAT_HISTORY);
    setActiveChatId(DUMMY_CHAT_HISTORY[0].id);
  }, []);

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: input },
      { sender: 'bot', text: "I hear you. You're not alone. Would you like to talk more about this?" },
    ]);

    setInput('');
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const startNewChat = () => {
    const newId = Date.now();
    setChatHistory([...chatHistory, { id: newId, title: 'New Conversation' }]);
    setActiveChatId(newId);
    setMessages([{ sender: 'bot', text: 'Hi! I am SootheU. How are you feeling today?' }]);
  };

  return (
    <div className="min-h-screen gradient-soft">
      <AppNavbar />
      <div className="flex h-[calc(100vh-80px)] mt-[72px]">
        <aside className="hidden lg:flex w-72 flex-col border-r border-border/50 bg-background/50 backdrop-blur-sm">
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
              {chatHistory.map((chat) => (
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
                  {chat.title}
                </button>
              ))}
            </nav>
          </ScrollArea>
        </aside>

        <div className="flex flex-1">
          <div className="hidden md:flex w-64 flex-col items-center justify-start pt-8 px-4 border-r border-border/50 bg-background/30 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center"
            >
              <div className="relative">
                <div className="w-32 h-32 rounded-full gradient-lavender flex items-center justify-center shadow-glow animate-float">
                  <div className="w-28 h-28 rounded-full bg-background/20 flex items-center justify-center">
                    <Sparkles className="w-12 h-12 text-primary-foreground" />
                  </div>
                </div>
                <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-green-500 border-4 border-background flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-white animate-pulse" />
                </div>
              </div>
              
              <h2 className="mt-6 text-xl font-bold font-display text-foreground">SootheU Buddy</h2>
              <p className="text-sm text-muted-foreground text-center mt-2">
                Your AI companion for emotional support
              </p>
              
              <div className="mt-6 w-full space-y-3">
                <div className="glass-card rounded-xl p-3 text-center">
                  <p className="text-xs text-muted-foreground">Available</p>
                  <p className="text-sm font-medium text-foreground">24/7 Support</p>
                </div>
                <div className="glass-card rounded-xl p-3 text-center">
                  <p className="text-xs text-muted-foreground">Chats today</p>
                  <p className="text-sm font-medium text-foreground">{messages.length} messages</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 justify-center">
                {['Listening', 'Supportive', 'Private'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="flex flex-1 flex-col">
            <header className="flex md:hidden items-center gap-3 border-b border-border/50 bg-background/50 backdrop-blur-sm px-6 py-4">
              <div className="w-10 h-10 rounded-full gradient-lavender flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-semibold text-foreground font-display">SootheU Buddy</h1>
                <p className="text-sm text-muted-foreground">Your AI companion</p>
              </div>
            </header>

            <ScrollArea className="flex-1 px-6 py-8">
              <div className="mx-auto max-w-2xl space-y-6">
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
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
                ))}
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
                />
                <Button variant="lavender" onClick={sendMessage}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
}
