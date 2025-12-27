import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [isVisible, setIsVisible] = useState(true);
  const location = useLocation();

  // Always show header on top hover
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (e.clientY < 50) { // Top 50px of screen
        setIsVisible(true);
      } else if (e.clientY > 100) { // Hide when mouse goes down
        setIsVisible(false);
      }
    };

    const handleScroll = () => {
      if (window.scrollY === 0) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className={`header ${isVisible ? 'visible' : ''}`}>
      <nav className="nav-container">
        <div className="nav-content">
          <ul className="nav-links">
            <li>
              <Link 
                to="/" 
                className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
              >
                <span className="nav-icon">🏠</span>
                <span className="nav-text">Home</span>
              </Link>
            </li>
            <li>
              <Link 
                to="/projects" 
                className={`nav-link ${location.pathname === '/projects' ? 'active' : ''}`}
              >
                <span className="nav-icon">💼</span>
                <span className="nav-text">Projects</span>
              </Link>
            </li>
            {/* <li>
              <Link 
                to="/project/dog-breed-classifier" 
                className={`nav-link ${location.pathname.includes('/project') ? 'active' : ''}`}
              >
                <span className="nav-icon">🔬</span>
                <span className="nav-text">Project Details</span>
              </Link>
            </li> */}
            {/* <li>
              <Link 
                to="/case-study/ecommerce-optimization" 
                className={`nav-link ${location.pathname.includes('/case-study') ? 'active' : ''}`}
              >
                <span className="nav-icon">📊</span>
                <span className="nav-text">Case Studies</span>
              </Link>
            </li> */}
            <li>
              <a 
                href="/#case-studies" 
                className="nav-link"
                onClick={(e) => {
                  if (location.pathname === '/') {
                    e.preventDefault();
                    const element = document.getElementById('case-studies');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }
                }}
              >
                <span className="nav-icon">📊</span>
                <span className="nav-text">Case Studies</span>
              </a>
            </li>
            <li>
              <a 
                href="/#about" 
                className="nav-link"
                onClick={(e) => {
                  if (location.pathname === '/') {
                    e.preventDefault();
                    const element = document.getElementById('about');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }
                }}
              >
                <span className="nav-icon">👤</span>
                <span className="nav-text">About</span>
              </a>
            </li>
            <li>
              <a 
                href="/#contact" 
                className="nav-link"
                onClick={(e) => {
                  if (location.pathname === '/') {
                    e.preventDefault();
                    const element = document.getElementById('contact');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }
                }}
              >
                <span className="nav-icon">📧</span>
                <span className="nav-text">Contact</span>
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;