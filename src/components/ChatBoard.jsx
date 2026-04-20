import React, { useEffect, useRef } from 'react';
import MessageItem from '../smallComponents/MessageItem';
import './ChatBoard.css';

export default function ChatBoard({ messages }) {
  const endOfMessagesRef = useRef(null);

  useEffect(() => {
    if (endOfMessagesRef.current) {
      endOfMessagesRef.current.scrollIntoView();
    }
  }, [messages]);

  return (
    <div className="chat-board-container">
      <div className="chat-header">
        <h2>Conversation Tab</h2>
      </div>
      <div className="chat-board">
        {messages.length === 0 ? (
          <div className="no-messages">No conversations yet. Start typing!</div>
        ) : (
          messages.map((msg) => (
            <MessageItem key={msg.id} userName={msg.userName} text={msg.text} />
          ))
        )}
        <div ref={endOfMessagesRef} />
      </div>
    </div>
  );
}
