import { Link } from 'react-router-dom';
import { ArrowRight, Target, Brain, TrendingUp, Zap } from 'lucide-react';
import './Landing.css';

function Landing() {
  const features = [
    {
      icon: Target,
      title: 'Focused Practice',
      description: 'Topic-wise questions that target your weak spots in DSA, JS, React, and more.'
    },
    {
      icon: Brain,
      title: 'Trap Detection',
      description: 'Learn why wrong answers are wrong. Understand the traps designed to mislead you.'
    },
    {
      icon: TrendingUp,
      title: 'Deep Insights',
      description: 'Go beyond scores with analysis of your logic gaps and improvement areas.'
    },
    {
      icon: Zap,
      title: 'Interview Ready',
      description: 'Systematic reinforcement to build confidence for technical interviews.'
    }
  ];

  return (
    <div className="landing">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Master Tech Interviews.<br />
            <span className="gradient-text">No Fluff.</span>
          </h1>
          <p className="hero-subtitle">
            Identify weaknesses in your technical knowledge. Fix them with adaptive practice. 
            Ace your interviews.
          </p>
          <Link to="/topics" className="cta-button">
            Start Practicing
            <ArrowRight size={20} />
          </Link>
        </div>
        
        <div className="hero-visual">
          <div className="code-card">
            <div className="code-header">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>
            <pre className="code-content">
{`function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`}
            </pre>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-number">0{index + 1}</div>
              <feature.icon className="feature-icon" size={24} />
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Explanation Section */}
      <section className="explanation-section">
        <div className="explanation-content">
          <h2 className="section-title">Fix what you don't know.</h2>
          <p className="section-subtitle">
            Most apps just tell you you're wrong. TechQuiz explains <strong>why</strong>. 
            We analyze your trap answers to help you debug your logic, not just memorize facts.
          </p>
          <ul className="feature-list">
            <li>✓ Immediate feedback on every question</li>
            <li>✓ Detailed explanations for trap answers</li>
            <li>✓ Track your progress over time</li>
          </ul>
        </div>
        
        <div className="demo-card">
          <div className="demo-question">
            <span className="demo-label">Q-DSA-01</span>
            <p>What is the time complexity of binary search?</p>
          </div>
          <div className="demo-options">
            <div className="demo-option wrong">A. O(n)</div>
            <div className="demo-option correct">B. O(log n) ✓</div>
            <div className="demo-option">C. O(n²)</div>
            <div className="demo-option">D. O(1)</div>
          </div>
          <div className="demo-explanation">
            <strong>Why it's not A:</strong>
            <p>O(n) is for linear search where you check every element. Binary search divides the search space in half each step.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Ready to get serious?</h2>
        <p>Stop guessing. Start improving with data-driven practice and deep technical understanding.</p>
        <Link to="/topics" className="cta-button">
          Start Practicing
          <ArrowRight size={20} />
        </Link>
      </section>
    </div>
  );
}

export default Landing;
