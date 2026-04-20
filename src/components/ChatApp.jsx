import React, { useState } from 'react';
import ChatBoard from './ChatBoard';
import UserInputsContainer from './UserInputsContainer';
import NumberConfig from '../smallComponents/NumberConfig';
import './ChatApp.css';

export default function ChatApp() {
  const [numUsers, setNumUsers] = useState(0);
  const [messages, setMessages] = useState([]);

  const handleSendMessage = (userName, text) => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { id: Date.now() + Math.random(), userName, text }]);
  };

  return (
    <div className="layout">
      <aside className="sidebar">
        <NumberConfig onApplyCount={setNumUsers} />
        <UserInputsContainer numUsers={numUsers} onSendMessage={handleSendMessage} />
      </aside>
      <main className="main-content">
        <ChatBoard messages={messages} />
      </main>
    </div>
  );
}
