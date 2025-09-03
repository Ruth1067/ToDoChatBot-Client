import React, { useState, useRef, useEffect } from "react";
import { Message } from "../types/message";
import MessageBubble from "./MessageBubble";
import { sendQuery } from "../services/api";

const Chat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    const responseText = await sendQuery(input);
    const assistantMessage: Message = { role: "assistant", content: responseText };
    setMessages((prev) => [...prev, assistantMessage]);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div
      style={{
        width: "400px",
        height: "600px",
        margin: "50px auto",
        display: "flex",
        flexDirection: "column",
        border: "1px solid #ccc",
        borderRadius: "10px",
        overflow: "hidden",
        boxShadow: "0 0 15px rgba(0,0,0,0.2)",
      }}
    >
      <div style={{ backgroundColor: "#007bff", color: "#fff", padding: "15px", fontWeight: "bold", fontSize: "18px" }}>
        Task Assistant
      </div>

      <div style={{ flex: 1, padding: "15px", overflowY: "auto", backgroundColor: "#fafafa" }}>
        {messages.map((msg, idx) => (
          <MessageBubble key={idx} message={msg} />
        ))}
        <div ref={bottomRef} />
      </div>

      <div style={{ display: "flex", padding: "10px", borderTop: "1px solid #ccc" }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="כתוב הודעה..."
          style={{
            flex: 1,
            padding: "10px 15px",
            borderRadius: "20px",
            border: "1px solid #ccc",
            outline: "none",
          }}
        />
        <button
          onClick={handleSend}
          style={{
            marginLeft: "10px",
            backgroundColor: "#007bff",
            color: "#fff",
            border: "none",
            padding: "10px 20px",
            borderRadius: "20px",
            cursor: "pointer",
          }}
        >
          שלח
        </button>
      </div>
    </div>
  );
};

export default Chat;
