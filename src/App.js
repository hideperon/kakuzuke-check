import React, { useState } from 'react';

function App() {
  const [currentCard, setCurrentCard] = useState(1); // 0: A, 1: B, 2: C

  const cards = [
    { letter: 'A', bgColor: 'bg-pink-200', cardColor: 'bg-gradient-to-br from-red-500 via-red-600 to-red-700' },
    { letter: 'B', bgColor: 'bg-blue-200', cardColor: 'bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700' },
    { letter: 'C', bgColor: 'bg-yellow-200', cardColor: 'bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-500' }
  ];

  const card = cards[currentCard];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 p-4">
      <div className="mb-6 text-center">
        <h1 className="text-5xl font-bold text-gray-800">格付けチェック</h1>
      </div>

      {/* Main card display */}
      <div className={`${card.bgColor} rounded-3xl p-8 shadow-2xl transition-all duration-300 mb-8`}>
        <div className="relative w-96 h-96 rounded-3xl overflow-hidden shadow-2xl">
          {/* Base with subtle gradient */}
          <div className={`absolute inset-0 ${card.cardColor}`}></div>
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-black/10"></div>
          
          {/* Hexagonal pattern */}
          <div className="absolute inset-0 opacity-15">
            <svg width="100%" height="100%">
              <defs>
                <pattern id="hexagons" x="0" y="0" width="50" height="43.4" patternUnits="userSpaceOnUse">
                  <polygon points="25,0 50,14.43 50,28.87 25,43.3 0,28.87 0,14.43" 
                           fill="none" stroke="white" strokeWidth="1.5"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hexagons)"/>
            </svg>
          </div>
          
          {/* Gold border */}
          <div className="absolute inset-0 border-[8px] rounded-3xl border-yellow-400/80"></div>
          <div className="absolute inset-3 border-[4px] rounded-2xl border-yellow-300/50"></div>
          
          {/* Letter - gold style */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-bold leading-none" 
                  style={{ 
                    fontSize: '380px',
                    fontFamily: 'serif',
                    background: 'linear-gradient(180deg, #E6C14A 0%, #D4AF37 40%, #A67C00 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    filter: 'drop-shadow(2px 2px 1px rgba(0,0,0,0.4)) drop-shadow(4px 4px 3px rgba(0,0,0,0.3))',
                    textShadow: 'none'
                  }}>
              {card.letter}
            </span>
          </div>
        </div>
      </div>

      {/* Large selection buttons with current selection label */}
      <div className="flex gap-4">
        {cards.map((c, index) => (
          <div key={index} className="flex flex-col items-center gap-2">
            {/* Show label only above selected button */}
            <div className="h-6">
              {currentCard === index && (
                <p className="text-sm font-semibold text-gray-600">
                  現在の選択
                </p>
              )}
            </div>
            <button
              onClick={() => setCurrentCard(index)}
              className={`${c.cardColor} text-white font-bold text-4xl w-24 h-24 rounded-2xl border-4 ${
                currentCard === index ? 'border-yellow-400 shadow-2xl scale-110' : 'border-white shadow-lg'
              } transition-all duration-200 hover:scale-105 active:scale-95`}
            >
              {c.letter}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;