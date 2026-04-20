import React from 'react';
import './MessageItem.css';

export default function MessageItem({ userName, text }) {
  return (
    <div className="message-item">
      <span className="message-author">{userName}:</span>
      <span className="message-text">{text}</span>
    </div>
  );
}
