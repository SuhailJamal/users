import React, { useState } from 'react';
import './NumberConfig.css';

export default function NumberConfig({ onApplyCount }) {
  const [count, setCount] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const val = parseInt(count, 10);
    if (!isNaN(val) && val >= 0) {
      onApplyCount(val);
    }
  };

  return (
    <div className="number-config">
      <h3>Configure</h3>
      <form onSubmit={handleSubmit} className="config-form">
        <label htmlFor="user-count">Number of Users</label>
        <div className="input-group">
          <input
            id="user-count"
            type="number"
            min="0"
            value={count}
            onChange={(e) => setCount(e.target.value)}
            placeholder="E.g. 3"
          />
          <button type="submit">Set</button>
        </div>
      </form>
    </div>
  );
}
