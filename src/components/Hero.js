import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const handleDownloadCV = () => {
    // Trigger CV download
    const link = document.createElement('a');
    link.href = '/Piyush_ATS_Resume.pdf'; // Make sure you have cv.pdf in your public folder
    link.download = '/Piyush_ATS_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1>Piyush Kumar</h1>
        <p>Developer & Designer | Available for Freelance Projects</p>
        <div className="hero-buttons">
          <Link to="/projects" className="btn">View My Work</Link>
          <button onClick={handleDownloadCV} className="btn btn-outline">
            Download CV
          </button>
          <a href="#contact" className="btn btn-outline">Hire Me</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;