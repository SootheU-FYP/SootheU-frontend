import { useState } from 'react';
import { motion } from 'framer-motion';
import PageLayout from '../../../components/PageLayout';
import { useMessages } from '../../therapists/context/MessagesContext';
import { Send, Loader2 } from 'lucide-react';

function ChatPage() {
  const {
    conversations,
    activeConversationId,
    messages,
    loading,
    sending,
    error,
    selectConversation,
    sendMessage,
    isOwnMessage,
  } = useMessages();

  const [draft, setDraft] = useState('');

  const activeConversation = conversations.find((c) => c.id === activeConversationId);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!draft.trim() || sending) return;
    const text = draft;
    setDraft('');
    try {
      await sendMessage(text);
    } catch {
      setDraft(text);
    }
  };

  const formatTime = (iso) => {
    if (!iso) return '';
    return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (iso) => {
    if (!iso) return '';
    return new Date(iso).toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
  };

  const groupedByDate = messages.reduce((acc, msg) => {
    const key = formatDate(msg.created_at);
    if (!acc[key]) acc[key] = [];
    acc[key].push(msg);
    return acc;
  }, {});

  return (
    <PageLayout title="Messages">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        {error && (
          <p className="mb-4 text-sm text-destructive bg-destructive/10 px-4 py-2 rounded-lg">{error}</p>
        )}

        <div className="flex h-[calc(100vh-160px)] bg-card rounded-2xl overflow-hidden shadow-soft border border-border md:flex-row flex-col">
          <aside className="w-full md:w-[300px] bg-secondary/50 border-r border-border flex flex-col max-md:max-h-[220px]">
            <h2 className="text-lg font-semibold text-foreground p-4 border-b border-border">Conversations</h2>
            <div className="flex-1 overflow-y-auto p-2">
              {loading && conversations.length === 0 ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="w-6 h-6 animate-spin text-primary" />
                </div>
              ) : conversations.length === 0 ? (
                <p className="text-center text-muted-foreground text-sm py-8">No conversations yet</p>
              ) : (
                conversations.map((conv) => {
                  const active = activeConversationId === conv.id;
                  return (
                    <button
                      key={conv.id}
                      type="button"
                      onClick={() => selectConversation(conv.id)}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl mb-1 text-left transition-all
                        ${active ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'}`}
                    >
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center font-semibold shrink-0
                          ${active ? 'bg-card text-primary' : 'bg-primary text-primary-foreground'}`}
                      >
                        {conv.client_name?.charAt(0) || '?'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm truncate">{conv.client_name}</div>
                        {conv.unread_count > 0 && (
                          <span className="text-xs opacity-80">{conv.unread_count} unread</span>
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </aside>

          <main className="flex-1 flex flex-col min-h-[360px]">
            {activeConversation ? (
              <>
                <header className="flex items-center gap-3 px-6 py-4 border-b border-border">
                  <div className="w-11 h-11 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                    {activeConversation.client_name?.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{activeConversation.client_name}</div>
                    <div className="text-xs text-muted-foreground">Client messaging</div>
                  </div>
                </header>

                <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
                  {loading && messages.length === 0 ? (
                    <div className="flex justify-center py-12">
                      <Loader2 className="w-8 h-8 animate-spin text-primary" />
                    </div>
                  ) : (
                    Object.entries(groupedByDate).map(([date, msgs]) => (
                      <div key={date} className="flex flex-col gap-3">
                        <div className="text-center text-xs text-muted-foreground">{date}</div>
                        {msgs.map((msg) => {
                          const mine = isOwnMessage(msg.sender_id);
                          return (
                            <div
                              key={msg.id}
                              className={`flex flex-col max-w-[75%] ${mine ? 'self-end items-end' : 'self-start items-start'}`}
                            >
                              <div
                                className={`px-4 py-2.5 rounded-2xl text-sm ${
                                  mine
                                    ? 'bg-primary text-primary-foreground rounded-br-md'
                                    : 'bg-muted text-foreground rounded-bl-md'
                                }`}
                              >
                                {msg.text}
                              </div>
                              <span className="text-[10px] text-muted-foreground mt-1 px-1">
                                {formatTime(msg.created_at)}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    ))
                  )}
                </div>

                <form onSubmit={handleSend} className="flex gap-3 px-4 py-4 border-t border-border">
                  <input
                    type="text"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Type a message..."
                    disabled={sending}
                    className="flex-1 px-4 py-3 text-sm rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                  <button
                    type="submit"
                    disabled={sending || !draft.trim()}
                    className="px-5 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 disabled:opacity-50 flex items-center gap-2 transition"
                  >
                    {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    Send
                  </button>
                </form>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-muted-foreground">
                Select a conversation to start messaging
              </div>
            )}
          </main>
        </div>
      </motion.div>
    </PageLayout>
  );
}

export default ChatPage;
