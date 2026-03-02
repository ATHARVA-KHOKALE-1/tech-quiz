import { Link } from 'react-router-dom';
import { Binary, Braces, Atom, Database, Code, Shuffle } from 'lucide-react';
import { useCallback, useRef } from 'react';
import questionsData from '../data/questions.json';
import './Topics.css';

function Topics() {
  const audioRef = useRef(null);

  // Play click sound on hover
  const playHoverSound = useCallback(() => {
    try {
      if (!audioRef.current) {
        audioRef.current = new Audio('/musicholder-click-sfx-287654.mp3');
        audioRef.current.volume = 0.5;
      }
      audioRef.current.currentTime = 0;
      audioRef.current.play();
    } catch (e) {
      // Audio not supported, fail silently
    }
  }, []);

  const iconMap = {
    Binary: Binary,
    Braces: Braces,
    Atom: Atom,
    Database: Database,
    Code: Code
  };

  const getQuestionCount = (topicId) => {
    return questionsData.questions.filter(q => q.topic === topicId).length;
  };

  return (
    <div className="topics-page">
      <div className="topics-header">
        <h1>Choose a Topic</h1>
        <p>Select a topic to start practicing. Each quiz contains 10 questions.</p>
      </div>

      <div className="topics-grid">
        {/* Mixed Topic Card */}
        <Link to="/quiz/mixed" className="topic-card mixed" onMouseEnter={playHoverSound}>
          <div className="topic-icon-wrapper" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
            <Shuffle size={28} />
          </div>
          <div className="topic-info">
            <h3>Mixed Topics</h3>
            <p>Random questions from all topics</p>
          </div>
          <div className="topic-meta">
            <span className="question-count">{questionsData.questions.length} questions</span>
          </div>
        </Link>

        {/* Individual Topic Cards */}
        {questionsData.topics.map((topic) => {
          const IconComponent = iconMap[topic.icon] || Code;
          const questionCount = getQuestionCount(topic.id);
          
          return (
            <Link key={topic.id} to={`/quiz/${topic.id}`} className="topic-card" onMouseEnter={playHoverSound}>
              <div 
                className="topic-icon-wrapper"
                style={{ backgroundColor: topic.color }}
              >
                <IconComponent size={28} />
              </div>
              <div className="topic-info">
                <h3>{topic.name}</h3>
                <p>{topic.description}</p>
              </div>
              <div className="topic-meta">
                <span className="question-count">{questionCount} questions</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default Topics;
