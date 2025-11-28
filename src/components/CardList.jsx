
import React, { useState, useMemo, useCallback } from 'react';

const CardList = ({ cards, currentSuit, onCardSelect, currentCardIndex }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCards = useMemo(() => {
    const searchLower = searchQuery.toLowerCase();

    if (!searchQuery) {
      return cards; 
    }

    return cards.filter(card => {
      return (
        card.name.toLowerCase().includes(searchLower) ||
        card.nameEn.toLowerCase().includes(searchLower) ||
        String(card.id).includes(searchLower)
      );
    });
  }, [cards, searchQuery]); 


  const currentCardId = useMemo(() => {
    const card = cards[currentCardIndex];
    return card ? card.id : null;
  }, [cards, currentCardIndex]);


  const handleSearchChange = useCallback((e) => {
    setSearchQuery(e.target.value);
  }, []);

  const handleClearSearch = useCallback(() => {
    setSearchQuery('');
  }, []);

  const handleCardClick = useCallback((cardId) => {
    const originalIndex = cards.findIndex(c => c.id === cardId);
    if (originalIndex !== -1) {
      onCardSelect(originalIndex);
    }
  }, [cards, onCardSelect]);
  
  // --------------------------------------------------------------------

  return (
    <div className="card-list">
      {/* 搜尋框 */}
      <div className="search-box">
        <input
          type="text"
          placeholder="搜尋牌名、ID..."
          value={searchQuery}
          onChange={handleSearchChange} 
          className="search-input"
        />
        {searchQuery && (
          <button 
            className="search-clear"
            onClick={handleClearSearch} 
          >
            ✕
          </button>
        )}
      </div>

      {/* 搜尋結果提示 */}
      {searchQuery && (
        <div className="search-result-info">
          找到 **{filteredCards.length}** 張牌
        </div>
      )}

      {/* 牌列表 */}
      <div className="card-list-scroll">
        {filteredCards.length > 0 ? (
          filteredCards.map((card) => {
            const isActive = card.id === currentCardId;
            
            return (
              <div
                key={card.id} 
                className={`card-list-item ${isActive ? 'active' : ''}`}
                data-suit={currentSuit} 
                onClick={() => handleCardClick(card.id)} 
              >
                {currentSuit === 'major' ? `${card.id}. ` : ''}
                {card.name} {card.nameEn}
              </div>
            );
          })
        ) : (
          <div className="no-results">
            沒有找到符合 `{searchQuery}` 的牌
          </div>
        )}
      </div>
    </div>
  );
};

export default CardList;