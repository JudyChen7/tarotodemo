// src/App.jsx

import React, { useState } from 'react';
import TabBar from './components/TabBar';
import CardDisplay from './components/CardDisplay';
import CardList from './components/CardList';
import { tarotData, suits } from './data/tarotData';
import './App.css';

function App() {
  const [currentSuit, setCurrentSuit] = useState('major');
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [showNote, setShowNote] = useState(false);

  const currentCards = tarotData[currentSuit];
  const currentCard = currentCards[currentCardIndex];

  // 切換牌組
  const handleSuitChange = (suitKey) => {
    setCurrentSuit(suitKey);
    setCurrentCardIndex(0); // 切換牌組時回到第一張
  };

  // 上一張牌
  const handlePrevCard = () => {
    setCurrentCardIndex((prev) => 
      prev > 0 ? prev - 1 : currentCards.length - 1
    );
  };

  // 下一張牌
  const handleNextCard = () => {
    setCurrentCardIndex((prev) => 
      prev < currentCards.length - 1 ? prev + 1 : 0
    );
  };

  // 選擇特定的牌
  const handleCardSelect = (index) => {
    setCurrentCardIndex(index);
  };

  return (
    <div className="app">
      <div className="container">
        {/* 頂部標籤列 */}
        <TabBar
          suits={suits}
          currentSuit={currentSuit}
          onSuitChange={handleSuitChange}
        />

        {/* 主要內容區 */}
        <div className="main-content">
          {/* 左側：卡片顯示 */}
          <CardDisplay
            card={currentCard}
            currentSuit={currentSuit}
            onPrevCard={handlePrevCard}
            onNextCard={handleNextCard}
          />

          {/* 右側：牌列表 */}
          <CardList
            cards={currentCards}
            currentSuit={currentSuit}
            onCardSelect={handleCardSelect}
            currentCardIndex={currentCardIndex}
          />
        </div>
      </div>

      {/* 右下角備註按鈕 */}
      <button className="note-button" onClick={() => setShowNote(true)}>
        <span style={{ fontSize: '20px' }}>i</span>
      </button>

      {/* 備註彈跳視窗 */}
      {showNote && (
        <div className="note-overlay" onClick={() => setShowNote(false)}>
          <div className="note-modal" onClick={(e) => e.stopPropagation()}>
            <button className="note-close" onClick={() => setShowNote(false)}>
              ✕
            </button>
            <h3 className="note-title">📖 關於本網站</h3>
            <div className="note-content">
              <p><strong>歡迎來到塔羅牌學習網站！</strong></p>
              <p>這是一個專為塔羅新手設計的塔羅牌介紹網頁，幫助你認識78張塔羅牌的意義與故事。</p>
              
              <div className="note-section">
                <p><strong>資料來源：</strong></p>
                <ul>
                  <li>經典偉特塔羅牌（Rider-Waite Tarot）</li>
                  <li>塔羅牌專業書籍與文獻</li>
                  <li>塔羅社群與研究資料</li>
                  <li>女巫的塔羅。芳療</li>
                </ul>
              </div>

              <div className="note-section">
                <p><strong>使用提示：</strong></p>
                <ul>
                  <li>點擊頂部標籤切換不同牌組</li>
                  <li>點擊牌面或按鈕切換正逆位</li>
                  <li>使用搜尋功能快速找牌</li>
                  <li>點擊右側列表直接跳轉</li>
                </ul>
              </div>

              <p className="note-footer">祝你在塔羅的世界中探索愉快！✨</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;