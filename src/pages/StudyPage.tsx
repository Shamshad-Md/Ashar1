import { useState, useMemo } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import Flashcard from '../components/Flashcard'
import { flashcards, Flashcard as FlashcardType } from '../data/flashcards'
import './StudyPage.css'

function StudyPage() {
  const { category } = useParams<{ category: string }>()
  const navigate = useNavigate()
  
  const [currentIndex, setCurrentIndex] = useState(0)
  const [incorrectCards, setIncorrectCards] = useState<FlashcardType[]>([])

  const categoryCards = useMemo(() => {
    if (!category) return []
    return flashcards.filter(card => card.category === category)
  }, [category])

  const currentCard = categoryCards[currentIndex]
  const isLastCard = currentIndex === categoryCards.length - 1

  const handleAnswer = (isCorrect: boolean) => {
    if (!currentCard) return

    if (!isCorrect) {
      setIncorrectCards(prev => [...prev, currentCard])
    }

    if (isLastCard) {
      // Session complete
      return
    } else {
      setCurrentIndex(prev => prev + 1)
    }
  }

  const handleFinish = () => {
    // Navigate back to home or show completion message
    navigate('/')
  }

  if (!category || categoryCards.length === 0) {
    return (
      <div className="study-page">
        <h1>Category not found</h1>
        <Link to="/study" className="back-button">
          Back to Categories
        </Link>
      </div>
    )
  }

  if (!currentCard) {
    return (
      <div className="study-page">
        <div className="completion-message">
          <h1>Study Session Complete!</h1>
          <p>You've reviewed all {categoryCards.length} cards in this category.</p>
          {incorrectCards.length > 0 && (
            <p className="incorrect-count">
              You got {incorrectCards.length} card{incorrectCards.length !== 1 ? 's' : ''} wrong.
            </p>
          )}
          <div className="completion-buttons">
            <button onClick={handleFinish} className="finish-button">
              Back to Home
            </button>
            <Link to="/study" className="category-button-link">
              Study Another Category
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="study-page">
      <div className="study-header">
        <h1>Study Mode: {category.charAt(0).toUpperCase() + category.slice(1)}</h1>
        <p className="progress">
          Card {currentIndex + 1} of {categoryCards.length}
        </p>
      </div>
      <Flashcard
        spanish={currentCard.spanish}
        english={currentCard.english}
        onAnswer={handleAnswer}
      />
      <Link to="/study" className="back-button">
        Back to Categories
      </Link>
    </div>
  )
}

export default StudyPage

