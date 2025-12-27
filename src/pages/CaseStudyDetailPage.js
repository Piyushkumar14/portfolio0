import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Sidebar from '../components/Sidebar';
import { useParams } from 'react-router-dom';
import '../App.css';

const CaseStudyDetailPage = () => {
  const { caseStudyId } = useParams();

  const caseStudyDetails = {
    'ecommerce-optimization': {
      id: 1,
      title: "E-commerce Platform Optimization",
      category: "Performance",
      duration: "6 weeks",
      image: "/ecommerce.jpg",
      challenge: "Slow loading (8+ seconds) causing 60% cart abandonment.",
      approach: "Performance audit, code splitting, image optimization.",
      solution: "Reduced load time to 2.1s with 220% conversion increase.",
      results: [
        { metric: "Load Time", value: "2.1s", improvement: "↓ 74%" },
        { metric: "Conversion", value: "+220%", improvement: "↑ 220%" },
        { metric: "Mobile Score", value: "98/100", improvement: "↑ 45pts" }
      ],
      technologies: ["React", "Next.js", "Webpack", "Redis"]
    },
    'analytics-dashboard': {
      id: 2,
      title: "Real-time Analytics Dashboard",
      category: "Real-time",
      duration: "8 weeks",
      image: "/analytics.jpg",
      challenge: "API latency and poor chart rendering for financial data.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      approach: "WebSocket implementation, custom chart library, caching.",
      solution: "<100ms latency dashboard with real-time updates.",
      results: [
        { metric: "Latency", value: "<100ms", improvement: "↓ 95%" },
        { metric: "Load Time", value: "1.4s", improvement: "↓ 82%" },
        { metric: "User Satisfaction", value: "4.9/5", improvement: "↑ 38%" }
      ],
      technologies: ["TypeScript", "WebSockets", "D3.js", "Node.js"]
    }
  };

  const caseStudy = caseStudyDetails[caseStudyId] || caseStudyDetails['ecommerce-optimization'];

  const sidebarItems = [
    { id: 1, title: "E-commerce Optimization", type: "Performance", duration: "6 weeks", path: "/case-study/ecommerce-optimization" },
    { id: 2, title: "Analytics Dashboard", type: "Real-time", duration: "8 weeks", path: "/case-study/analytics-dashboard" },
    { id: 3, title: "Healthcare Redesign", type: "UX", duration: "10 weeks", path: "/case-study/healthcare-redesign" }
  ];

  return (
    <div className="case-study-detail-page">
      <Header />
      
      <div className="page-layout">
        <Sidebar 
          items={sidebarItems}
          title="All Case Studies"
          type="case-studies"
        />
        
        <main className="detail-content">
          <article className="case-study-article">
            <header className="article-header">
              <div className="case-study-meta">
                <span className="case-category">{caseStudy.category}</span>
                <span className="case-duration">{caseStudy.duration}</span>
              </div>
              <h1>{caseStudy.title}</h1>
            </header>
            
            <div className="article-hero">
              <img src={caseStudy.image} alt={caseStudy.title} />
            </div>
            
            <div className="article-sections">
              <section className="section-challenge">
                <h2>📈 The Challenge</h2>
                <p>{caseStudy.challenge}</p>
              </section>
              
              <section className="section-approach">
                <h2>🔧 Our Approach</h2>
                <p>{caseStudy.approach}</p>
              </section>
              
              <section className="section-solution">
                <h2>✨ The Solution</h2>
                <p>{caseStudy.solution}</p>
              </section>
              
              <section className="section-results">
                <h2>📊 Measurable Results</h2>
                <div className="results-grid">
                  {caseStudy.results.map((result, index) => (
                    <div key={index} className="result-card">
                      <div className="result-value">{result.value}</div>
                      <div className="result-metric">{result.metric}</div>
                      <div className="result-improvement">{result.improvement}</div>
                    </div>
                  ))}
                </div>
              </section>
              
              <section className="section-tech">
                <h2>🛠 Technologies Used</h2>
                <div className="tech-tags">
                  {caseStudy.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </section>
            </div>
          </article>
        </main>
      </div>
      
      <Footer />
    </div>
  );
};

export default CaseStudyDetailPage;