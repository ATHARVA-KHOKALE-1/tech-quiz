import { Check, X } from 'lucide-react';
import './OptionButton.css';

function OptionButton({ 
  option, 
  index, 
  isSelected, 
  isAnswered, 
  isCorrect, 
  correctAnswer,
  onClick 
}) {
  const letters = ['A', 'B', 'C', 'D'];
  
  let className = 'option-button';
  if (isAnswered) {
    if (index === correctAnswer) {
      className += ' correct';
    } else if (isSelected && !isCorrect) {
      className += ' incorrect';
    } else {
      className += ' disabled';
    }
  } else if (isSelected) {
    className += ' selected';
  }

  return (
    <button 
      className={className}
      onClick={() => onClick(index)}
      disabled={isAnswered}
    >
      <span className="option-letter">{letters[index]}</span>
      <span className="option-text">{option}</span>
      {isAnswered && index === correctAnswer && (
        <Check className="option-icon correct-icon" size={20} />
      )}
      {isAnswered && isSelected && !isCorrect && (
        <X className="option-icon incorrect-icon" size={20} />
      )}
    </button>
  );
}

export default OptionButton;
