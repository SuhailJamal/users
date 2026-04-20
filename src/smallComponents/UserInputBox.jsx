import React, { useState } from 'react';
import './UserInputBox.css';

export default function UserInputBox({ userName, onSendMessage }) {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (text.trim()) {
      onSendMessage(userName, text);
      setText('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="user-input-box">
      <div className="user-name">{userName}</div>
      <div className="chat-input-group">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`Type a message...`}
        />
        <button onClick={handleSend}>Enter</button>
      </div>
    </div>
  );
}
