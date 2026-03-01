import { AlertCircle, CheckCircle } from 'lucide-react';
import './TrapExplanation.css';

function TrapExplanation({ isCorrect, explanation }) {
  return (
    <div className={`trap-explanation ${isCorrect ? 'correct' : 'incorrect'}`}>
      <div className="explanation-header">
        {isCorrect ? (
          <>
            <CheckCircle className="explanation-icon" size={24} />
            <span>Correct!</span>
          </>
        ) : (
          <>
            <AlertCircle className="explanation-icon" size={24} />
            <span>Why it's not correct:</span>
          </>
        )}
      </div>
      <p className="explanation-text">{explanation}</p>
    </div>
  );
}

export default TrapExplanation;
