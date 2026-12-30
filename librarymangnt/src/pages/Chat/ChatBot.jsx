import { useEffect, useRef, useState } from "react";
import { Sparkles, Send, Trash2, BookOpen, User } from "lucide-react";
import api from "../../services/api.js";

const SUGGESTIONS = [
  "Recommend a gripping mystery novel",
  "Best productivity books for students",
  "Which sci-fi classics should I start with?",
  "Suggest a feel-good weekend read",
];

const ChatBot = () => {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat, loading]);

  const sendMessage = async (presetText) => {
    const userText = (typeof presetText === "string" ? presetText : message).trim();
    if (!userText || loading) return;

    setChat((prev) => [...prev, { sender: "user", text: userText }]);
    setMessage("");

    try {
      setLoading(true);
      const res = await api.post("/chat", { message: userText });
      setChat((prev) => [
        ...prev,
        {
          sender: "bot",
          text: res.data.reply || "I'm not sure how to answer that yet.",
        },
      ]);
    } catch (error) {
      console.error(error);
      setChat((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "I ran into a quick hiccup reaching the AI service. Please try again.",
          error: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 md:py-8">
      <div className="bg-white border border-[#E7E2D9] rounded-[28px] shadow-editorial overflow-hidden flex flex-col h-[calc(100vh-140px)] min-h-[520px] max-h-[760px]">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-[#14181F] to-[#312E81] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/20">
              <Sparkles size={19} className="text-amber-300" />
            </div>
            <div>
              <h1 className="font-display text-lg font-semibold leading-tight">
                LibraVerse AI Librarian
              </h1>
              <p className="text-xs text-indigo-200 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Online · Ready to recommend your next read
              </p>
            </div>
          </div>

          {chat.length > 0 && (
            <button
              type="button"
              onClick={() => setChat([])}
              title="Clear conversation"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-100 hover:text-white bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full transition-colors cursor-pointer"
            >
              <Trash2 size={13} />
              Clear
            </button>
          )}
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4 bg-[#FAF9F6]">
          {chat.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center max-w-lg mx-auto py-8">
              <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                <BookOpen size={26} />
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#14181F] mb-2">
                What are you in the mood to read?
              </h2>
              <p className="text-sm text-[#6B7280] mb-6 leading-relaxed">
                Ask for genre recommendations, reading lists, author deep-dives,
                or book summaries — I’m here to help.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full">
                {SUGGESTIONS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="text-left text-xs font-medium text-[#14181F] bg-white hover:bg-indigo-50 hover:text-indigo-700 border border-[#E7E2D9] hover:border-indigo-300 rounded-2xl px-4 py-3 transition-all cursor-pointer shadow-2xs"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            chat.map((msg, index) => {
              const isUser = msg.sender === "user";
              return (
                <div
                  key={index}
                  className={`flex items-end gap-2.5 animate-fade-up ${
                    isUser ? "justify-end" : "justify-start"
                  }`}
                >
                  {!isUser && (
                    <div className="w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0">
                      <Sparkles size={13} />
                    </div>
                  )}

                  <div
                    className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                      isUser
                        ? "bg-[#14181F] text-white rounded-br-sm"
                        : msg.error
                          ? "bg-rose-50 text-rose-700 border border-rose-200 rounded-bl-sm"
                          : "bg-white text-[#14181F] border border-[#E7E2D9] shadow-2xs rounded-bl-sm"
                    }`}
                  >
                    {msg.text}
                  </div>

                  {isUser && (
                    <div className="w-7 h-7 rounded-full bg-[#E7E2D9] text-[#525B6A] flex items-center justify-center shrink-0">
                      <User size={13} />
                    </div>
                  )}
                </div>
              );
            })
          )}

          {loading && (
            <div className="flex items-end gap-2.5">
              <div className="w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0">
                <Sparkles size={13} />
              </div>
              <div className="bg-white border border-[#E7E2D9] px-4 py-3 rounded-2xl rounded-bl-sm inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:0ms]" />
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:150ms]" />
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:300ms]" />
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Composer */}
        <form
          onSubmit={handleSubmit}
          className="p-4 bg-white border-t border-[#E7E2D9] flex items-center gap-2.5"
        >
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask about books, genres, or recommendations…"
            disabled={loading}
            className="flex-1 h-12 px-5 rounded-full bg-[#FAF9F6] border border-[#E7E2D9] text-sm text-[#14181F] placeholder:text-[#858E9E] focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none transition-all"
          />
          <button
            type="submit"
            disabled={loading || !message.trim()}
            aria-label="Send message"
            className="h-12 w-12 rounded-full bg-gradient-to-r from-indigo-700 to-indigo-600 hover:from-indigo-800 hover:to-indigo-700 text-white flex items-center justify-center shadow-md disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer shrink-0"
          >
            <Send size={17} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatBot;
