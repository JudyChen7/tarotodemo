
import React, { useState, useMemo } from 'react';

const CardDisplay = ({ card, currentSuit, onPrevCard, onNextCard }) => {

  const [isReversed, setIsReversed] = useState(false);
  const [imageError, setImageError] = useState(false);

  const togglePosition = () => {
    setIsReversed(!isReversed);
  };

  const imagePath = useMemo(() => {
    if (!card || !currentSuit) return null;
    if (imageError) setImageError(false); // 手動重置錯誤狀態

    try {
      const paddedId = String(card.id).padStart(2, '0');
      const folderName = currentSuit === 'pentacles' ? 'coin' : currentSuit;
      return new URL(`../assets/cards/${folderName}/${paddedId}.jpg`, import.meta.url).href;
    } catch {
      return null;
    }
  }, [card?.id, currentSuit, imageError, card]); // 確保依賴項完整
  

  return (
    <div className="card-display">
      <div className="card-wrapper">
        {/* 牌面區域 */}
        <div 
          className={`card-image ${isReversed ? 'reversed' : ''}`}
          onClick={togglePosition}
          style={{ cursor: 'pointer' }}
        >
          {!imageError && imagePath ? (
            <img 
              src={imagePath} 
              alt={`${card.name} ${card.nameEn}`}
              onError={() => setImageError(true)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: '14px'
              }}
            />
          ) : (
            <div className="card-image-content">
              牌面
            </div>
          )}
          {isReversed && (
            <div className="reversed-indicator">逆位</div>
          )}
        </div>

        {/* 牌資訊區域 */}
        <div className="card-info">
          <div className="card-label">牌名</div>
          <div className="card-name">
            {currentSuit === 'major' ? `${card.id}. ` : ''}
            {card.name} {card.nameEn}
          </div>

          {/* 正逆位切換按鈕 */}
          <div className="position-toggle">
            <button
              className={`position-btn ${!isReversed ? 'active' : ''}`}
              onClick={() => setIsReversed(false)}
            >
              正位
            </button>
            <button
              className={`position-btn ${isReversed ? 'active' : ''}`}
              onClick={() => setIsReversed(true)}
            >
              逆位
            </button>
          </div>

          <div className="card-meaning-label">
            {isReversed ? '逆位意義' : '正位意義'}
          </div>
          <div className="card-meaning">
            {(isReversed ? card.reversedMeaning : card.uprightMeaning)
              .split('\n')
              .map((line, i) => (
                <span key={i}>{line}</span>
              ))
            }
          </div>

          {/* 牌的故事 */}
          {card.story && (
            <>
              <div className="card-story-label">牌義故事</div>
              <div className="card-story">{card.story}</div>
            </>
          )}
        </div>
      </div>

      {/* 導航按鈕 - 新增 data-suit 以同步顏色 */}
      <div className="navigation" data-suit={currentSuit}>
        <button className="nav-btn" onClick={onPrevCard}>
          上一張
        </button>
        <button className="nav-btn" onClick={onNextCard}>
          下一張
        </button>
      </div>
    </div>
  );
};

export default CardDisplay;