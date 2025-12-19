import { useEffect, useRef, useState } from 'react';
import { RiChatSmile3Fill } from 'react-icons/ri';

export default function Chatbot() {
  const DUMMY_CHAT_HISTORY = [
    { id: 1, title: 'Coping with Feeling Down' },
    { id: 2, title: 'Anxiety at Night' },
  ];
  // =========================
  // STATE
  // =========================
  const [chatHistory, setChatHistory] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);

  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hi! I am SootheU 🤍 How are you feeling today?' },
  ]);

  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    setChatHistory(DUMMY_CHAT_HISTORY);
    setActiveChatId(DUMMY_CHAT_HISTORY[0].id);
  }, [DUMMY_CHAT_HISTORY]);
  // =========================
  // SEND MESSAGE (TEMP LOCAL)
  // =========================
  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: input },
      { sender: 'bot', text: 'I hear you. You’re not alone.' },
    ]);

    setInput('');
  };

  // =========================
  // AUTO SCROLL
  // =========================
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // =========================
  // UI
  // =========================
  return (
    <div className="h-screen flex bg-[#FFF3F3] text-gray-800">
      {/* ================= SIDEBAR ================= */}
      <aside className="hidden md:flex w-64 flex-col border-r border-[#310b5a]/20 bg-white">
        <div className="px-4 py-5 font-semibold text-lg text-[#310b5a]">SootheU</div>

        <button className="flex items-center my-3 mx-2 text-[#310b5a] text-sm p-3 font-medium hover:bg-[#793eab]/20 rounded-2xl cursor-pointer">
          <RiChatSmile3Fill size={20} color="#310b5a" className="inline mr-2" /> New Chat
        </button>

        <h1 className="text-gray-500 px-3 py-3">Conversations</h1>
        <nav className="flex-1 space-y-1 px-2">
          {chatHistory.map((chat) => (
            <button
              key={chat.id}
              onClick={() => setActiveChatId(chat.id)}
              className={`w-full rounded-xl px-3 py-2 text-left text-sm font-medium transition ${
                activeChatId === chat.id
                  ? 'bg-[#793eab]/20 text-[#310b5a]'
                  : 'text-gray-500 hover:bg-gray-100'
              }`}
            >
              {chat.title}
            </button>
          ))}
        </nav>
      </aside>

      {/* ================= MAIN CHAT ================= */}
      <div className="flex flex-1 flex-col">
        {/* Header */}
        <header className="flex items-center gap-3 border-b border-[#310b5a]/20 bg-white px-6 py-4">
          <img
            src="/mini-avatar.png"
            alt="Avatar"
            className="h-10 w-10 rounded-full object-cover"
          />
          <h1 className="font-semibold text-[#310b5a]">SootheU Buddy</h1>
        </header>

        {/* Messages */}
        <main className="flex-1 overflow-y-auto px-6 py-8">
          <div className="mx-auto max-w-3xl space-y-10">
            {messages.map((msg, i) => (
              <div key={i} className="flex gap-4">
                {msg.sender === 'bot' && (
                  <img
                    src="/mini-avatar.png"
                    alt="Bot"
                    className="h-9 w-9 rounded-full object-cover"
                  />
                )}

                <div
                  className={`rounded-b-2xl px-4 py-3 text-sm shadow-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'ml-auto bg-[#310b5a] text-white rounded-tl-2xl'
                      : 'bg-[#793eab]/30 text-gray-800 rounded-tr-2xl'
                  }`}
                >
                  {msg.text}
                </div>
                {msg.sender === 'user' && (
                  <img
                    src="/Client-pic.jpeg"
                    alt="client"
                    className="h-9 w-9 rounded-full object-cover"
                  />
                )}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
          <img
            src="./avatar.png"
            alt="Chatbot Avatar"
            className="absolute bottom-14 left-60 h-4/6"
          />
        </main>

        {/* Input */}
        <footer className="border-t border-[#2596be]/20 bg-white px-6 py-4">
          <div className="mx-auto flex max-w-3xl items-center gap-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Message SootheU…"
              className="flex-1 rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#310b5a]"
            />
            <button
              onClick={sendMessage}
              className="rounded-xl bg-[#310b5a] px-5 py-3 text-sm font-medium text-white hover:opacity-90"
            >
              Send
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
