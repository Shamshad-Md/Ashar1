import { Link } from 'react-router-dom'
import './CategorySelectionPage.css'

interface CategorySelectionPageProps {
  mode: 'study' | 'quiz'
}

function CategorySelectionPage({ mode }: CategorySelectionPageProps) {
  const categories = [
    { id: 'animals', name: 'Animals' },
    { id: 'food', name: 'Food' },
    { id: 'verbs', name: 'Verbs' }
  ]

  return (
    <div className="category-selection-page">
      <h1>{mode === 'study' ? 'Study Mode' : 'Quiz Mode'}</h1>
      <p>Select a category:</p>
      <div className="categories">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/${mode}/${category.id}`}
            className="category-button"
          >
            {category.name}
          </Link>
        ))}
      </div>
      <Link to="/" className="back-button">
        Back to Home
      </Link>
    </div>
  )
}

export default CategorySelectionPage

