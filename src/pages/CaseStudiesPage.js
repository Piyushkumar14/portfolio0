import React from 'react';
import { Link } from 'react-router-dom';
import HoverNav from '../components/HoverNav';
import Footer from '../components/Footer';
import '../App.css';
import Header from '../components/Header';

const CaseStudiesPage = () => {
  const caseStudies = [
    {
      id: 1,
      title: "E-commerce Platform Optimization",
      description: "Performance optimization that increased conversions by 220%",
      category: "Performance",
      duration: "6 weeks",
      icon: "⚡",
      metrics: ["74% faster", "220% conversions", "53% less bounce"]
    },
    {
      id: 2,
      title: "Real-time Analytics Dashboard",
      description: "WebSocket-powered dashboard with sub-100ms latency",
      category: "Real-time",
      duration: "8 weeks",
      icon: "📊",
      metrics: ["<100ms latency", "95% accuracy", "40% productivity"]
    },
    {
      id: 3,
      title: "Healthcare Portal Redesign",
      description: "UX redesign that improved task success rate by 55%",
      category: "UX/UI",
      duration: "10 weeks",
      icon: "🏥",
      metrics: ["55% success rate", "68% fewer calls", "AAA accessibility"]
    }
  ];

  return (
    <div className="case-studies-listing-page">
      <Header />
      
      <main className="case-studies-listing-content">
        <div className="page-header">
          <h1>Case Studies</h1>
          <p className="page-subtitle">Detailed analysis of projects and problem-solving approaches</p>
        </div>
        
        <div className="case-studies-grid">
          {caseStudies.map((study) => (
            <div key={study.id} className="case-study-listing-card">
              <div className="case-study-icon">{study.icon}</div>
              
              <div className="case-study-content">
                <div className="case-study-header">
                  <span className="case-category">{study.category}</span>
                  <span className="case-duration">{study.duration}</span>
                </div>
                
                <h2>{study.title}</h2>
                <p className="case-description">{study.description}</p>
                
                <div className="case-metrics">
                  {study.metrics.map((metric, index) => (
                    <span key={index} className="metric-tag">{metric}</span>
                  ))}
                </div>
                
                <Link to={`/case-study/${study.id}`} className="view-case-btn">
                  Read Full Case Study →
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        <div className="back-to-home">
          <Link to="/" className="btn btn-outline">
            ← Back to Home
          </Link>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default CaseStudiesPage;