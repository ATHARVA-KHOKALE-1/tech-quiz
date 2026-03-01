import { Link, useLocation } from 'react-router-dom';
import { Moon, Sun, Brain } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import './Navbar.css';

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <Brain className="brand-icon" />
          <span>TechQuiz</span>
        </Link>

        <div className="navbar-links">
          <Link 
            to="/topics" 
            className={`nav-link ${location.pathname === '/topics' ? 'active' : ''}`}
          >
            Practice
          </Link>
          <Link 
            to="/dashboard" 
            className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}
          >
            Dashboard
          </Link>
          
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
