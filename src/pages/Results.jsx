import { useLocation, Link, useNavigate } from 'react-router-dom';
import { Trophy, Target, Clock, RotateCcw, Home, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { getTopicName, formatTime } from '../utils/analytics';
import './Results.css';

function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const [expandedAnswers, setExpandedAnswers] = useState({});
  
  const { score = 0, total = 0, answers = [], topicId = 'mixed' } = location.state || {};
  
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  const totalTime = answers.reduce((sum, a) => sum + a.timeTaken, 0);

  const toggleAnswer = (index) => {
    setExpandedAnswers(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const getGrade = () => {
    if (percentage >= 90) return { grade: 'A+', message: 'Outstanding! 🎉', color: '#22c55e' };
    if (percentage >= 80) return { grade: 'A', message: 'Excellent work!', color: '#22c55e' };
    if (percentage >= 70) return { grade: 'B', message: 'Good job!', color: '#84cc16' };
    if (percentage >= 60) return { grade: 'C', message: 'Keep practicing!', color: '#eab308' };
    if (percentage >= 50) return { grade: 'D', message: 'Needs improvement', color: '#f97316' };
    return { grade: 'F', message: 'Don\'t give up!', color: '#ef4444' };
  };

  const gradeInfo = getGrade();

  if (!location.state) {
    return (
      <div className="results-page">
        <div className="no-results">
          <p>No quiz results found.</p>
          <Link to="/topics" className="btn-primary">Start a Quiz</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="results-page">
      <div className="results-container">
        {/* Header Stats */}
        <div className="results-header">
          <div className="grade-circle" style={{ borderColor: gradeInfo.color }}>
            <span className="grade" style={{ color: gradeInfo.color }}>{gradeInfo.grade}</span>
            <span className="percentage">{percentage}%</span>
          </div>
          <h1>{gradeInfo.message}</h1>
          <p className="topic-label">{getTopicName(topicId)}</p>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <Trophy className="stat-icon" style={{ color: '#eab308' }} />
            <div className="stat-info">
              <span className="stat-value">{score}/{total}</span>
              <span className="stat-label">Correct Answers</span>
            </div>
          </div>
          <div className="stat-card">
            <Target className="stat-icon" style={{ color: '#6366f1' }} />
            <div className="stat-info">
              <span className="stat-value">{percentage}%</span>
              <span className="stat-label">Accuracy</span>
            </div>
          </div>
          <div className="stat-card">
            <Clock className="stat-icon" style={{ color: '#06b6d4' }} />
            <div className="stat-info">
              <span className="stat-value">{formatTime(totalTime)}</span>
              <span className="stat-label">Total Time</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="action-buttons">
          <button 
            className="btn-primary"
            onClick={() => navigate(`/quiz/${topicId}`)}
          >
            <RotateCcw size={20} />
            Try Again
          </button>
          <Link to="/topics" className="btn-secondary">
            <Home size={20} />
            All Topics
          </Link>
          <Link to="/dashboard" className="btn-secondary">
            View Dashboard
          </Link>
        </div>

        {/* Answer Review */}
        <div className="answers-review">
          <h2>Review Your Answers</h2>
          <div className="answers-list">
            {answers.map((answer, index) => (
              <div 
                key={index} 
                className={`answer-item ${answer.correct ? 'correct' : 'incorrect'}`}
              >
                <div 
                  className="answer-header"
                  onClick={() => toggleAnswer(index)}
                >
                  <div className="answer-status">
                    <span className={`status-badge ${answer.correct ? 'correct' : 'incorrect'}`}>
                      {answer.correct ? '✓' : '✗'}
                    </span>
                    <span className="question-preview">
                      Q{index + 1}: {answer.question.slice(0, 60)}...
                    </span>
                  </div>
                  <div className="answer-meta">
                    <span className="time-taken">{answer.timeTaken}s</span>
                    {expandedAnswers[index] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                </div>
                
                {expandedAnswers[index] && (
                  <div className="answer-details">
                    <p className="full-question">{answer.question}</p>
                    <div className="answer-explanation">
                      <strong>{answer.correct ? 'Why it\'s correct:' : 'Why it\'s wrong:'}</strong>
                      <p>{answer.explanation}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Results;
