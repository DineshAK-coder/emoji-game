import { useState } from 'react';
import { emojiList } from './data/emojiData';
import GameCard from './components/GameCard';
import './App.css';

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const currentEmoji = emojiList[currentIndex];

    if (userInput.trim().toLowerCase() === currentEmoji.name.toLowerCase()) {
      setScore(prev => prev + 1);
      setFeedback({ type: 'success', message: 'Correct!' });
      
      // Move to next emoji after a short delay
      setTimeout(() => {
        setFeedback(null);
        setUserInput('');
        setCurrentIndex((prev) => (prev + 1) % emojiList.length);
      }, 1500);
    } else {
      setFeedback({ type: 'error', message: 'Try again!' });
    }
  };

  return (
    <div className="app-container">
      <GameCard
        emoji={emojiList[currentIndex].emoji}
        userInput={userInput}
        setUserInput={setUserInput}
        onCalculate={handleSubmit}
        feedback={feedback}
        score={score}
      />
    </div>
  );
}

export default App;