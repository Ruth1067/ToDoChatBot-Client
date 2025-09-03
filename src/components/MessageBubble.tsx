import React from "react";
import { Message } from "../types/message";

interface Props {
  message: Message;
}

const MessageBubble: React.FC<Props> = ({ message }) => {
  const isUser = message.role === "user";
  return (
    <div style={{ display: "flex", flexDirection: isUser ? "row-reverse" : "row", marginBottom: "10px" }}>
      <div
        style={{
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          backgroundColor: isUser ? "#007bff" : "#e0e0e0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: isUser ? "#fff" : "#000",
          fontSize: "18px",
        }}
      >
        {isUser ? "🧑" : "🤖"}
      </div>
      <div
        style={{
          maxWidth: "70%",
          padding: "10px 15px",
          borderRadius: "20px",
          marginLeft: isUser ? "0" : "10px",
          marginRight: isUser ? "10px" : "0",
          backgroundColor: isUser ? "#007bff" : "#f0f0f0",
          color: isUser ? "#fff" : "#000",
          wordBreak: "break-word",
        }}
      >
        {message.content}
      </div>
    </div>
  );
};

export default MessageBubble;
