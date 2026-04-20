import React from 'react';
import UserInputBox from '../smallComponents/UserInputBox';
import './UserInputsContainer.css';

export default function UserInputsContainer({ numUsers, onSendMessage }) {
  if (numUsers <= 0) {
    return <div className="empty-users">Please enter a valid number of users above.</div>;
  }

  const userBoxes = Array.from({ length: numUsers }, (_, index) => (
    <UserInputBox
      key={index}
      userName={`User ${index + 1}`}
      onSendMessage={onSendMessage}
    />
  ));

  return (
    <div className="user-inputs-container">
      <h3>Active Users ({numUsers})</h3>
      <div className="inputs-list">
        {userBoxes}
      </div>
    </div>
  );
}
