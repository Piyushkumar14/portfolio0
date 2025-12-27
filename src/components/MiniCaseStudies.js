import React from 'react';
import { Link } from 'react-router-dom';

const MiniCaseStudies = () => {
  const caseStudies = [
    {
      id: 1,
      title: "E-commerce Platform Optimization",
      shortDescription: "Improved load time by 74% and increased conversions by 220% through performance optimization and responsive design implementation.",
      duration: "6 weeks",
      category: "Performance",
      metrics: ["Load Time: 2.1s", "Conversion: +220%", "Mobile Score: 98/100"],
      path: "/case-study/ecommerce-optimization"
    },
    {
      id: 2,
      title: "Real-time Analytics Dashboard",
      shortDescription: "Built live data visualization system with WebSocket implementation achieving <100ms latency for financial data analytics.",
      duration: "8 weeks",
      category: "Real-time",
      metrics: ["Latency: <100ms", "User Satisfaction: 4.9/5", "Productivity: +40%"],
      path: "/case-study/analytics-dashboard"
    },
    {
      id: 3,
      title: "Healthcare Portal Redesign",
      shortDescription: "Redesigned medical portal interface simplifying navigation and reducing support calls by 68% through improved UX design.",
      duration: "10 weeks",
      category: "UX Design",
      metrics: ["Task Success: 94%", "Support Calls: ↓68%", "Onboarding: 3.2min"],
      path: "/case-study/healthcare-redesign"
    }
  ];

  return (
    <section id="case-studies" className="case-studies">
      <div className="section-header">
        <h2>Case Studies</h2>
        <p className="section-subtitle">Brief overview of impactful projects with detailed analysis available</p>
      </div>

      <div className="case-studies-grid">
        {caseStudies.map((study) => (
          <div key={study.id} className="case-study-card">
            <div className="card-header">
              <span className="case-category">{study.category}</span>
              <span className="case-duration">{study.duration}</span>
            </div>
            
            <h3 className="case-title">{study.title}</h3>
            
            <p className="case-description">{study.shortDescription}</p>
            
            <div className="case-metrics">
              {study.metrics.map((metric, index) => (
                <span key={index} className="metric-tag">{metric}</span>
              ))}
            </div>
            
            <div className="card-footer">
              <Link to={study.path} className="view-case-btn">
                View Full Case Study →
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="section-footer">
        <p>Each case study includes detailed problem analysis, approach, solution, and measurable results.</p>
      </div>
    </section>
  );
};

export default MiniCaseStudies;