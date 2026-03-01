import './QuestionCard.css';

function QuestionCard({ question, currentIndex, totalQuestions }) {
  const difficultyColors = {
    easy: '#22c55e',
    medium: '#eab308',
    hard: '#ef4444'
  };

  return (
    <div className="question-card">
      <div className="question-header">
        <span className="question-number">
          Question {currentIndex + 1} of {totalQuestions}
        </span>
        <span 
          className="difficulty-badge"
          style={{ backgroundColor: difficultyColors[question.difficulty] }}
        >
          {question.difficulty}
        </span>
      </div>
      <h2 className="question-text">{question.question}</h2>
    </div>
  );
}

export default QuestionCard;
