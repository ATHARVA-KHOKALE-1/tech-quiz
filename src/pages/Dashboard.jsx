import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  Target, 
  Clock, 
  Award,
  ArrowRight,
  Trash2
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { getStats, getTopicName, formatTime } from '../utils/analytics';
import './Dashboard.css';

function Dashboard() {
  const [quizHistory, setQuizHistory] = useLocalStorage('quizHistory', []);
  const stats = getStats(quizHistory);

  const clearHistory = () => {
    if (window.confirm('Are you sure you want to clear all quiz history?')) {
      setQuizHistory([]);
    }
  };

  // Prepare data for topic accuracy chart
  const topicChartData = Object.entries(stats.topicAccuracy).map(([topic, accuracy]) => ({
    topic: getTopicName(topic).split(' ')[0], // Short name
    accuracy
  }));

  if (quizHistory.length === 0) {
    return (
      <div className="dashboard-page">
        <div className="empty-dashboard">
          <Award size={64} className="empty-icon" />
          <h2>No Quiz History Yet</h2>
          <p>Complete some quizzes to see your performance analytics here.</p>
          <Link to="/topics" className="btn-primary">
            Start Practicing
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>Your Dashboard</h1>
          <p>Track your progress and identify areas for improvement</p>
        </div>
        <button className="clear-btn" onClick={clearHistory}>
          <Trash2 size={16} />
          Clear History
        </button>
      </div>

      {/* Stats Overview */}
      <div className="stats-overview">
        <div className="overview-card">
          <div className="overview-icon" style={{ background: 'rgba(99, 102, 241, 0.2)' }}>
            <Target size={24} style={{ color: '#6366f1' }} />
          </div>
          <div className="overview-content">
            <span className="overview-value">{stats.avgAccuracy}%</span>
            <span className="overview-label">Avg. Accuracy</span>
          </div>
        </div>
        
        <div className="overview-card">
          <div className="overview-icon" style={{ background: 'rgba(34, 197, 94, 0.2)' }}>
            <Award size={24} style={{ color: '#22c55e' }} />
          </div>
          <div className="overview-content">
            <span className="overview-value">{stats.totalAttempts}</span>
            <span className="overview-label">Quizzes Taken</span>
          </div>
        </div>
        
        <div className="overview-card">
          <div className="overview-icon" style={{ background: 'rgba(234, 179, 8, 0.2)' }}>
            <Clock size={24} style={{ color: '#eab308' }} />
          </div>
          <div className="overview-content">
            <span className="overview-value">{stats.avgTime}s</span>
            <span className="overview-label">Avg. Time/Question</span>
          </div>
        </div>
        
        <div className="overview-card">
          <div className="overview-icon" style={{ background: 'rgba(6, 182, 212, 0.2)' }}>
            <TrendingUp size={24} style={{ color: '#06b6d4' }} />
          </div>
          <div className="overview-content">
            <span className="overview-value">{Object.keys(stats.topicAccuracy).length}</span>
            <span className="overview-label">Topics Practiced</span>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        {/* Recent Performance */}
        <div className="chart-card">
          <h3>Recent Performance</h3>
          <p className="chart-subtitle">Accuracy trend over last attempts</p>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={stats.recentTrend}>
                <XAxis 
                  dataKey="day" 
                  stroke="var(--text-muted)"
                  tick={{ fill: 'var(--text-muted)' }}
                />
                <YAxis 
                  domain={[0, 100]}
                  stroke="var(--text-muted)"
                  tick={{ fill: 'var(--text-muted)' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    background: 'var(--bg-secondary)', 
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px'
                  }}
                  labelStyle={{ color: 'var(--text-primary)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="accuracy" 
                  stroke="#6366f1" 
                  strokeWidth={3}
                  dot={{ fill: '#6366f1', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Topic Performance */}
        <div className="chart-card">
          <h3>Topic Performance</h3>
          <p className="chart-subtitle">Accuracy by topic</p>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={topicChartData} layout="vertical">
                <XAxis 
                  type="number" 
                  domain={[0, 100]}
                  stroke="var(--text-muted)"
                  tick={{ fill: 'var(--text-muted)' }}
                />
                <YAxis 
                  type="category" 
                  dataKey="topic" 
                  stroke="var(--text-muted)"
                  tick={{ fill: 'var(--text-muted)' }}
                  width={80}
                />
                <Tooltip 
                  contentStyle={{ 
                    background: 'var(--bg-secondary)', 
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px'
                  }}
                />
                <Bar 
                  dataKey="accuracy" 
                  fill="#6366f1"
                  radius={[0, 4, 4, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Strengths & Weaknesses */}
      <div className="insights-section">
        <div className="insight-card strengths">
          <h3>💪 Strong Topics</h3>
          {stats.strongTopics.length > 0 ? (
            <ul>
              {stats.strongTopics.map(topic => (
                <li key={topic}>
                  {getTopicName(topic)}
                  <span className="accuracy-badge good">{stats.topicAccuracy[topic]}%</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="no-data">Keep practicing to identify your strengths!</p>
          )}
        </div>

        <div className="insight-card weaknesses">
          <h3>📚 Needs Practice</h3>
          {stats.weakTopics.length > 0 ? (
            <ul>
              {stats.weakTopics.map(topic => (
                <li key={topic}>
                  {getTopicName(topic)}
                  <span className="accuracy-badge weak">{stats.topicAccuracy[topic]}%</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="no-data">Great job! All topics are above 70%!</p>
          )}
        </div>
      </div>

      {/* Recent History */}
      <div className="history-section">
        <h3>Recent Quizzes</h3>
        <div className="history-list">
          {quizHistory.slice(0, 10).map((quiz, index) => (
            <div key={quiz.id || index} className="history-item">
              <div className="history-info">
                <span className="history-topic">{getTopicName(quiz.topic)}</span>
                <span className="history-date">
                  {new Date(quiz.date).toLocaleDateString()}
                </span>
              </div>
              <div className="history-stats">
                <span className="history-score">{quiz.score}/{quiz.total}</span>
                <span 
                  className={`history-percentage ${quiz.percentage >= 70 ? 'good' : 'weak'}`}
                >
                  {quiz.percentage}%
                </span>
                <span className="history-time">{formatTime(quiz.timeSpent)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
