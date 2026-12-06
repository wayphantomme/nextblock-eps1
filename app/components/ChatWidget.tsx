"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  role: "user" | "model";
  parts: { text: string }[];
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const MAX_CHARS = 500;

  useEffect(() => {
    if (isOpen && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, isOpen]);

  async function sendMessage() {
    const text = inputText.trim();
    if (!text || isTyping) return;

    const userMessage: Message = {
      role: "user",
      parts: [{ text }],
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInputText("");
    setIsTyping(true);

    try {
      const history = updatedMessages
        .filter((m) => m.role === "user" || m.role === "model")
        .slice(-10);

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history.slice(0, -1),
          userMessage: text,
        }),
      });

      const data = await res.json();
      const aiMessage: Message = {
        role: "model",
        parts: [{ text: data.reply ?? "Maaf, ada kendala. Silakan coba lagi." }],
      };
      setMessages([...updatedMessages, aiMessage]);
    } catch {
      const errorMessage: Message = {
        role: "model",
        parts: [
          {
            text: "Maaf, ada kendala koneksi. Silakan coba lagi atau hubungi kami via WhatsApp. 🌸",
          },
        ],
      };
      setMessages([...updatedMessages, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <>
      {/* Chat Panel */}
      {isOpen && (
        <div
          className="fixed bottom-24 right-4 z-50 flex flex-col"
          style={{
            width: "340px",
            height: "480px",
            background: "#fff9f9",
            borderRadius: "16px",
            boxShadow: "0 8px 32px rgba(219,112,147,0.18)",
            border: "1.5px solid #f9c6d0",
            overflow: "hidden",
          }}
        >
          {/* Header */}
          <div
            style={{
              background: "linear-gradient(135deg, #e8647a 0%, #c94b6a 100%)",
              padding: "14px 16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexShrink: 0,
            }}
          >
            <span style={{ color: "#fff", fontWeight: 700, fontSize: "15px" }}>
              Tanya Bunga Nusantara 🌸
            </span>
            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: "transparent",
                border: "none",
                color: "#fff",
                fontSize: "20px",
                cursor: "pointer",
                lineHeight: 1,
                padding: "0 4px",
              }}
              aria-label="Tutup chat"
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "14px 12px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {messages.length === 0 && (
              <div
                style={{
                  textAlign: "center",
                  color: "#b06080",
                  fontSize: "13px",
                  marginTop: "24px",
                  lineHeight: 1.6,
                }}
              >
                👋 Halo! Ada yang bisa aku bantu seputar Bunga Nusantara?
              </div>
            )}

            {messages.map((msg, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                }}
              >
                <div
                  style={{
                    maxWidth: "80%",
                    padding: "8px 12px",
                    borderRadius:
                      msg.role === "user"
                        ? "14px 14px 4px 14px"
                        : "14px 14px 14px 4px",
                    background:
                      msg.role === "user"
                        ? "linear-gradient(135deg, #e8647a, #c94b6a)"
                        : "#fce8ef",
                    color: msg.role === "user" ? "#fff" : "#6b2a40",
                    fontSize: "13.5px",
                    lineHeight: 1.5,
                    wordBreak: "break-word",
                    boxShadow:
                      msg.role === "user"
                        ? "0 2px 8px rgba(201,75,106,0.2)"
                        : "0 2px 8px rgba(0,0,0,0.06)",
                  }}
                >
                  {msg.parts[0]?.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div style={{ display: "flex", justifyContent: "flex-start" }}>
                <div
                  style={{
                    padding: "8px 14px",
                    borderRadius: "14px 14px 14px 4px",
                    background: "#fce8ef",
                    color: "#b06080",
                    fontSize: "13px",
                    fontStyle: "italic",
                  }}
                >
                  Sedang mengetik...
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div
            style={{
              borderTop: "1px solid #f9c6d0",
              padding: "10px 12px",
              background: "#fff",
              flexShrink: 0,
            }}
          >
            <div style={{ position: "relative" }}>
              <textarea
                value={inputText}
                onChange={(e) => {
                  if (e.target.value.length <= MAX_CHARS) {
                    setInputText(e.target.value);
                  }
                }}
                onKeyDown={handleKeyDown}
                placeholder="Ketik pertanyaan..."
                rows={2}
                style={{
                  width: "100%",
                  resize: "none",
                  border: "1.5px solid #f4b8c8",
                  borderRadius: "10px",
                  padding: "8px 48px 8px 10px",
                  fontSize: "13.5px",
                  color: "#4a1a2a",
                  outline: "none",
                  background: "#fff9fb",
                  fontFamily: "inherit",
                  boxSizing: "border-box",
                }}
              />
              <button
                onClick={sendMessage}
                disabled={!inputText.trim() || isTyping}
                style={{
                  position: "absolute",
                  right: "8px",
                  bottom: "8px",
                  background:
                    !inputText.trim() || isTyping ? "#f4b8c8" : "#e8647a",
                  border: "none",
                  borderRadius: "8px",
                  color: "#fff",
                  fontSize: "16px",
                  cursor: !inputText.trim() || isTyping ? "not-allowed" : "pointer",
                  padding: "4px 8px",
                  lineHeight: 1,
                }}
                aria-label="Kirim pesan"
              >
                ➤
              </button>
            </div>
            <div
              style={{
                fontSize: "11px",
                color: inputText.length >= MAX_CHARS ? "#e8647a" : "#c08090",
                textAlign: "right",
                marginTop: "3px",
              }}
            >
              {inputText.length}/{MAX_CHARS}
            </div>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Tutup chat" : "Buka chat"}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          zIndex: 50,
          width: "58px",
          height: "58px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #e8647a 0%, #c94b6a 100%)",
          border: "none",
          cursor: "pointer",
          fontSize: "26px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 16px rgba(201,75,106,0.35)",
          transition: "transform 0.2s, box-shadow 0.2s",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.1)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
        }}
      >
        {isOpen ? "✕" : "🌸"}
      </button>
    </>
  );
}
