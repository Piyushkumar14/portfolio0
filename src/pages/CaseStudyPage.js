import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import '../App.css';

const CaseStudyPage = () => {
  const { id } = useParams();
  const [selectedSection, setSelectedSection] = useState('overview');
  
  const caseStudies = [
    {
      id: 1,
      title: "E-commerce Platform Optimization",
      category: "Performance Optimization",
      duration: "6 weeks",
      client: "E-commerce Startup",
      overview: "Optimized an existing e-commerce platform to improve performance, user experience, and conversion rates.",
      challenge: "The client's online store had 60% cart abandonment due to slow loading times (8+ seconds) and poor mobile experience, resulting in significant revenue loss.",
      approach: [
        "Conducted comprehensive performance audit using Lighthouse",
        "Implemented code splitting and lazy loading techniques",
        "Optimized all images to WebP format",
        "Reduced third-party scripts by 70%",
        "Built responsive design system for mobile optimization"
      ],
      solution: "Delivered a completely optimized platform with focus on performance, mobile experience, and conversion optimization.",
      results: [
        { metric: "Load Time", before: "8.5s", after: "2.1s", improvement: "↓ 74%" },
        { metric: "Mobile Score", before: "53/100", after: "98/100", improvement: "↑ 45 pts" },
        { metric: "Conversion Rate", before: "1.5%", after: "4.8%", improvement: "↑ 220%" },
        { metric: "Bounce Rate", before: "68%", after: "32%", improvement: "↓ 53%" }
      ],
      technologies: ["React", "Next.js", "Webpack", "Redis", "Cloudflare", "Lighthouse"],
      learnings: [
        "Performance optimization directly impacts business metrics",
        "Mobile-first approach is critical for e-commerce",
        "Third-party script management is often overlooked"
      ],
      images: [
        "/performance-chart.jpg",
        "/mobile-comparison.jpg",
        "/conversion-graph.jpg"
      ]
    },
    // Add more case studies here
  ];

  const currentStudy = caseStudies.find(study => study.id === parseInt(id)) || caseStudies[0];

  const sidebarItems = [
    { id: 'overview', title: 'Overview', subtitle: 'Project summary', icon: '📋' },
    { id: 'challenge', title: 'Challenge', subtitle: 'Problem statement', icon: '🎯' },
    { id: 'approach', title: 'Approach', subtitle: 'Methodology', icon: '🔧' },
    { id: 'solution', title: 'Solution', subtitle: 'Implementation', icon: '✨' },
    { id: 'results', title: 'Results', subtitle: 'Metrics & impact', icon: '📊' },
    { id: 'technologies', title: 'Technologies', subtitle: 'Tech stack', icon: '🛠️' }
  ];

  const renderContent = () => {
    switch(selectedSection) {
      case 'overview':
        return (
          <div className="content-section">
            <h2>Project Overview</h2>
            <p className="overview-text">{currentStudy.overview}</p>
            
            <div className="overview-details">
              <div className="detail-card">
                <h4>Client</h4>
                <p>{currentStudy.client}</p>
              </div>
              <div className="detail-card">
                <h4>Duration</h4>
                <p>{currentStudy.duration}</p>
              </div>
              <div className="detail-card">
                <h4>Category</h4>
                <p>{currentStudy.category}</p>
              </div>
            </div>
            
            {currentStudy.images && currentStudy.images[0] && (
              <div className="content-image">
                <img src={currentStudy.images[0]} alt="Project overview" />
              </div>
            )}
          </div>
        );
      
      case 'challenge':
        return (
          <div className="content-section">
            <h2>The Challenge</h2>
            <p className="challenge-text">{currentStudy.challenge}</p>
            
            {currentStudy.images && currentStudy.images[1] && (
              <div className="content-image right">
                <img src={currentStudy.images[1]} alt="Challenge visualization" />
                <p className="image-caption">Before optimization: High bounce rate due to slow performance</p>
              </div>
            )}
            
            <div className="problem-points">
              <h4>Key Problems Identified:</h4>
              <ul>
                <li>Slow loading times leading to user frustration</li>
                <li>Poor mobile experience on various devices</li>
                <li>High cart abandonment rates</li>
                <li>Inefficient code structure</li>
              </ul>
            </div>
          </div>
        );
      
      case 'approach':
        return (
          <div className="content-section">
            <h2>My Approach</h2>
            <p>Implemented a systematic approach to identify and solve performance bottlenecks:</p>
            
            <div className="approach-steps">
              {currentStudy.approach.map((step, index) => (
                <div key={index} className="step-card">
                  <div className="step-number">{index + 1}</div>
                  <p>{step}</p>
                </div>
              ))}
            </div>
            
            {currentStudy.images && currentStudy.images[2] && (
              <div className="content-image">
                <img src={currentStudy.images[2]} alt="Approach diagram" />
              </div>
            )}
          </div>
        );
      
      case 'solution':
        return (
          <div className="content-section">
            <h2>The Solution</h2>
            <p className="solution-text">{currentStudy.solution}</p>
            
            <div className="solution-features">
              <h4>Key Features Implemented:</h4>
              <div className="features-grid">
                <div className="feature-card">
                  <h5>Performance Optimization</h5>
                  <p>Code splitting, lazy loading, and image optimization</p>
                </div>
                <div className="feature-card">
                  <h5>Mobile-First Design</h5>
                  <p>Responsive layouts and touch-friendly interactions</p>
                </div>
                <div className="feature-card">
                  <h5>Analytics Integration</h5>
                  <p>Real-time performance monitoring and user tracking</p>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'results':
        return (
          <div className="content-section">
            <h2>Results & Impact</h2>
            
            <div className="results-grid">
              {currentStudy.results.map((result, index) => (
                <div key={index} className="result-card-large">
                  <div className="result-header">
                    <h4>{result.metric}</h4>
                    <span className="improvement">{result.improvement}</span>
                  </div>
                  <div className="result-comparison">
                    <div className="before">
                      <span className="label">Before</span>
                      <span className="value">{result.before}</span>
                    </div>
                    <div className="arrow">→</div>
                    <div className="after">
                      <span className="label">After</span>
                      <span className="value">{result.after}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="business-impact">
              <h4>Business Impact</h4>
              <p>The improvements resulted in significant revenue growth and improved customer satisfaction.</p>
            </div>
          </div>
        );
      
      case 'technologies':
        return (
          <div className="content-section">
            <h2>Technology Stack</h2>
            
            <div className="tech-stack-grid">
              {currentStudy.technologies.map((tech, index) => (
                <div key={index} className="tech-card">
                  <div className="tech-name">{tech}</div>
                  <div className="tech-role">
                    {tech === 'React' || tech === 'Next.js' ? 'Frontend Framework' :
                     tech === 'Webpack' ? 'Build Tool' :
                     tech === 'Redis' ? 'Caching' :
                     tech === 'Cloudflare' ? 'CDN & Security' :
                     tech === 'Lighthouse' ? 'Audit Tool' : 'Technology'}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="architecture-overview">
              <h4>Architecture Overview</h4>
              <p>The solution followed a modern microservices architecture with focus on scalability and maintainability.</p>
            </div>
          </div>
        );
      
      default:
        return <div>Select a section</div>;
    }
  };

  return (
    <div className="case-study-page">
      <Header />
      
      <div className="case-study-layout">
        <Sidebar 
          title="Case Study Sections"
          items={sidebarItems}
          onItemSelect={setSelectedSection}
          selectedItem={selectedSection}
        />
        
        <main className="case-study-content">
          <div className="case-study-header">
            <Link to="/case-studies" className="back-link">
              ← Back to Case Studies
            </Link>
            <h1>{currentStudy.title}</h1>
            <div className="case-study-meta">
              <span className="meta-item">{currentStudy.category}</span>
              <span className="meta-item">{currentStudy.duration}</span>
              <span className="meta-item">{currentStudy.client}</span>
            </div>
          </div>
          
          <div className="case-study-body">
            {renderContent()}
          </div>
        </main>
      </div>
      
      <Footer />
    </div>
  );
};

export default CaseStudyPage;