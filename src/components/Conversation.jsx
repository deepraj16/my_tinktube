import React from 'react';

const Conversation = ({ conversation }) => {
  return (
    <div className="conversation">
      <h3>Conversation</h3>
      <div className="messages">
        {conversation.map((msg, i) => (
          <div key={i} className={`message ${msg.type}`}>
            <div className="message-header">
              <span>{msg.type === "user" ? "You" : "AI Assistant"}</span>
              <span className="timestamp">{msg.timestamp.toLocaleTimeString()}</span>
            </div>
            <div className="message-text">{msg.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Conversation;
