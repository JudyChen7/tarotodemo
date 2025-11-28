
import React from 'react';

const TabBar = ({ suits, currentSuit, onSuitChange }) => {
  return (
    <div className="tabs">
      {suits.map((suit) => (
        <button
          key={suit.key}
          className={`tab ${currentSuit === suit.key ? 'active' : ''}`}
          data-suit={suit.key}
          onClick={() => onSuitChange(suit.key)}
        >
          {suit.label}
        </button>
      ))}
    </div>
  );
};

export default TabBar;