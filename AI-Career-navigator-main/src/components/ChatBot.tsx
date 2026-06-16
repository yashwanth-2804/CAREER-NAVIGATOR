// src/components/ChatBot.tsx
"use client";
import { useEffect, useRef, useState } from "react";

type Msg = { id: number; role: "user" | "bot"; text: string };

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    { id: 0, role: "bot", text: "Hi! Ask me about careers, resumes, interviews or languages." },
  ]);
  const [loading, setLoading] = useState(false);
  const idRef = useRef(1);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  // auto-scroll to bottom on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  async function sendMessage() {
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg: Msg = { id: idRef.current++, role: "user", text: trimmed };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });

      const data = await res.json();

      // support either { reply: "..." } or { response: "..." } depending on your API
      const botText = (data?.reply ?? data?.response) ?? "Sorry, I couldn't find an answer.";

      const botMsg: Msg = { id: idRef.current++, role: "bot", text: botText };
      setMessages((m) => [...m, botMsg]);
    } catch (err) {
      console.error("Chat error:", err);
      setMessages((m) => [
        ...m,
        { id: idRef.current++, role: "bot", text: "⚠️ Error contacting server. Try again." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function onKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating button when closed */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open chat"
          className="flex items-center gap-3 px-4 py-3 rounded-full shadow-2xl transform hover:scale-105 transition bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-white"
        >
          <span className="text-xl">💬</span>
          <span className="font-semibold">Career Chat</span>
        </button>
      )}

      {/* Chat panel */}
      {open && (
        <div className="w-80 sm:w-96 max-w-[92vw] bg-white rounded-2xl shadow-2xl overflow-hidden border-2 border-indigo-600">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-indigo-600 via-pink-500 to-yellow-400">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-black font-bold">AI</div>
              <div>
                <div className="text-sm font-bold text-black">Career ChatBot</div>
                <div className="text-xs text-black/70">Answers from your dataset</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setMessages([{ id: 0, role: "bot", text: "Hi! Ask me about careers, resumes, interviews or languages." }]);
                }}
                className="text-xs px-2 py-1 rounded-md bg-white/30 text-black/90 hover:bg-white/50"
                title="Reset chat"
              >
                Reset
              </button>

              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="px-2 py-1 rounded-md bg-white/20 text-black/90 hover:bg-white/40"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="h-64 overflow-y-auto px-3 py-3 space-y-3 bg-gradient-to-b from-white to-gray-50"
            role="log"
            aria-live="polite"
          >
            {messages.map((m) => (
              <div
                key={m.id}
                className={`max-w-[85%] break-words px-3 py-2 rounded-xl ${m.role === "user" ? "ml-auto bg-yellow-300" : "mr-auto bg-gray-100"}`}
                style={{ color: "#000" }} /* enforce black text */
              >
                <div className="text-sm" style={{ color: "#000" }}>
                  {m.text}
                </div>
              </div>
            ))}

            {/* typing indicator */}
            {loading && (
              <div className="max-w-[60%] mr-auto bg-gray-100 px-3 py-2 rounded-xl" style={{ color: "#000" }}>
                <div className="text-sm italic">AI is typing…</div>
              </div>
            )}
          </div>

          {/* Input area */}
          <div className="px-3 py-3 bg-white border-t">
            <div className="flex gap-2 items-center">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKey}
                placeholder="Ask about careers, resume, interviews..."
                className="flex-1 px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-400 text-black"
                style={{ color: "#000" }}
              />
              <button
                onClick={sendMessage}
                disabled={loading}
                className="px-4 py-2 rounded-lg font-semibold shadow-md bg-gradient-to-r from-purple-600 to-pink-500 text-white hover:scale-105 disabled:opacity-60 transition-transform"
              >
                Send
              </button>
            </div>

            <div className="mt-2 flex justify-between text-xs text-black/70">
              <span>Data answers only • keep queries short</span>
              <button
                onClick={() => {
                  // quick suggestions
                  setInput("best careers for coding");
                }}
                className="underline"
              >
                Try: careers
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
