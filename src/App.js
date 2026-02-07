import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import './App.css';

function App() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);

  const handleYes = () => {
    setYesPressed(true);
    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#ff0000', '#ffaabb', '#ffffff']
    });
  };

  // This is the function that was missing!
  const getNoButtonText = () => {
    const phrases = [
      "No",
      "Are you sure?",
      "Really sure??",
      "Think again!",
      "Last chance!",
      "Surely not?",
      "You might regret this!",
      "Give it another thought!",
      "Are you absolutely sure?",
      "This could be a mistake!",
      "Have a heart!",
      "Don't be so cold!",
      "Change of mind?",
      "Is that your final answer?",
      "You're breaking my heart ;("
    ];
    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  const moveDistance = noCount * 40; 

  if (yesPressed) {
    return (
      <div className="page-wrapper zoom-active">
        <div className="nebula-bg"></div>
        <div className="final-message">
          <h1 className="reveal-text">Hehe, Cutie ❤️</h1>
          <h2 className="sub-reveal-text">21st ko h Valentine's Day!</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div className="nebula-bg"></div>
      <div className="container">
        <h1 className="text-header">Will you be my Valentine, Khushi?</h1>
        <div className="buttons-container">
          <button 
            className="heart-button-wrapper" 
            style={{ transform: `scale(${1 + noCount * 0.2})` }}
            onClick={handleYes}
          >
            <svg viewBox="0 0 32 32" className="heart-svg">
              <path d="M16 28.261s-14-7.926-14-17.046c0-9.356 13.159-10.399 14-.454 0.841-9.945 14-8.902 14 0.454 0 9.12-14 17.046-14 17.046z" />
            </svg>
            <span className="heart-text">Yes</span>
          </button>

          <button
            className="no-button"
            style={{ transform: `translateX(${moveDistance}px)` }}
            onClick={() => setNoCount(noCount + 1)}
          >
            {getNoButtonText()}
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;