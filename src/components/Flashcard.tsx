import { useState } from 'react'
import './Flashcard.css'

interface FlashcardProps {
  spanish: string
  english: string
  onAnswer: (isCorrect: boolean) => void
}

function Flashcard({ spanish, english, onAnswer }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  const handleFlip = () => {
    if (!isFlipped) {
      setIsFlipped(true)
    }
  }

  const handleAnswer = (isCorrect: boolean) => {
    onAnswer(isCorrect)
    setIsFlipped(false)
  }

  return (
    <div className="flashcard-container">
      <div 
        className={`flashcard ${isFlipped ? 'flipped' : ''}`}
        onClick={handleFlip}
      >
        <div className="flashcard-front">
          <div className="flashcard-content">
            <h2>{spanish}</h2>
            <p className="hint">Click to reveal translation</p>
          </div>
        </div>
        <div className="flashcard-back">
          <div className="flashcard-content">
            <h2>{english}</h2>
          </div>
        </div>
      </div>
      {isFlipped && (
        <div className="answer-buttons">
          <button 
            className="answer-button answer-button-correct"
            onClick={() => handleAnswer(true)}
          >
            ✅ I got it right
          </button>
          <button 
            className="answer-button answer-button-incorrect"
            onClick={() => handleAnswer(false)}
          >
            ❌ I got it wrong
          </button>
        </div>
      )}
    </div>
  )
}

export default Flashcard

