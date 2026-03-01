import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useQuiz } from '../hooks/useQuiz';
import QuestionCard from '../components/QuestionCard';
import OptionButton from '../components/OptionButton';
import TrapExplanation from '../components/TrapExplanation';
import ProgressBar from '../components/ProgressBar';
import './Quiz.css';

function Quiz() {
  const { topicId } = useParams();
  const navigate = useNavigate();
  const {
    currentQuestion,
    currentIndex,
    selectedAnswer,
    isAnswered,
    score,
    answers,
    progress,
    isQuizComplete,
    initializeQuiz,
    selectAnswer,
    nextQuestion,
    totalQuestions
  } = useQuiz(topicId === 'mixed' ? null : topicId);

  useEffect(() => {
    initializeQuiz(topicId === 'mixed' ? null : topicId);
  }, [topicId, initializeQuiz]);

  useEffect(() => {
    if (isQuizComplete) {
      navigate('/results', { 
        state: { 
          score, 
          total: totalQuestions, 
          answers,
          topicId 
        } 
      });
    }
  }, [isQuizComplete, navigate, score, totalQuestions, answers, topicId]);

  if (!currentQuestion) {
    return (
      <div className="quiz-page">
        <div className="loading">Loading questions...</div>
      </div>
    );
  }

  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
  const explanation = isCorrect 
    ? currentQuestion.explanation 
    : currentQuestion.trapExplanations[selectedAnswer];

  return (
    <div className="quiz-page">
      <div className="quiz-container">
        <ProgressBar progress={progress} />
        
        <QuestionCard 
          question={currentQuestion}
          currentIndex={currentIndex}
          totalQuestions={totalQuestions}
        />

        <div className="options-container">
          {currentQuestion.options.map((option, index) => (
            <OptionButton
              key={index}
              option={option}
              index={index}
              isSelected={selectedAnswer === index}
              isAnswered={isAnswered}
              isCorrect={selectedAnswer === currentQuestion.correctAnswer}
              correctAnswer={currentQuestion.correctAnswer}
              onClick={selectAnswer}
            />
          ))}
        </div>

        {isAnswered && (
          <>
            <TrapExplanation 
              isCorrect={isCorrect}
              explanation={explanation}
            />
            
            <button className="next-button" onClick={nextQuestion}>
              {currentIndex < totalQuestions - 1 ? 'Next Question' : 'See Results'}
              <ArrowRight size={20} />
            </button>
          </>
        )}

        <div className="quiz-footer">
          <span className="score-display">
            Score: {score}/{currentIndex + (isAnswered ? 1 : 0)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Quiz;
