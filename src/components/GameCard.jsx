import React from 'react';
import './GameCard.css';

const GameCard = ({ emoji, userInput, setUserInput, onCalculate, feedback, score }) => {
  return (
    <div className="game-card">
      <header className="game-header">
        <h1>Emoji Game 🎮</h1>
        <p className="score-text">Score: {score}</p>
      </header>

      <div className="emoji-display">{emoji}</div>

      <form onSubmit={onCalculate} className="game-form">
        <input
          type="text"
          placeholder="Guess the emoji"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          className="guess-input"
        />
        <button type="submit" className="submit-btn">Submit</button>
      </form>

      {feedback && (
        <div className={`feedback ${feedback.type}`}>
          {feedback.type === 'success' ? '✅' : '❌'} {feedback.message}
        </div>
      )}
    </div>
  );
};

export default GameCard;