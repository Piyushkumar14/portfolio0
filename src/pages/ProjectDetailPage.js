import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Sidebar from '../components/Sidebar';
import { useParams } from 'react-router-dom';
import '../App.css';

const ProjectDetailPage = () => {
  const { projectId } = useParams();

  const projectDetails = {
    'dog-breed-classifier': {
      id: 1,
      title: "Dogs Breed Classifier",
      type: "Machine Learning",
      duration: "4 weeks",
      image: "/src/assets/CO2.webp",
      problem: "Pet adoption platforms needed accurate breed identification from user photos.",
      approach: "Implemented CNN with transfer learning from InceptionV3.",
      solution: "92% accurate breed classifier with real-time prediction API.",
      technologies: [
        { name: "Python", purpose: "Core development" },
        { name: "TensorFlow", purpose: "Deep learning framework" },
        { name: "OpenCV", purpose: "Image processing" },
        { name: "Flask", purpose: "API backend" }
      ],
      results: [
        { metric: "Accuracy", value: "92%", change: "+40%" },
        { metric: "Prediction Time", value: "<2s", change: "-80%" }
      ],
      github: "https://github.com/yourusername/dog-breed-classifier"
    },
    'portfolio': {
      id: 2,
      title: "Portfolio Website",
      type: "Web Development",
      duration: "3 weeks",
      image: "/portfolio.jpg",
      problem: "Needed professional online presence to showcase work effectively.",
      approach: "Built responsive React app with modern design principles.",
      solution: "High-performance portfolio with detailed case studies.",
      technologies: [
        { name: "React", purpose: "Frontend framework" },
        { name: "CSS3", purpose: "Styling" },
        { name: "Netlify", purpose: "Deployment" }
      ],
      results: [
        { metric: "Load Time", value: "1.2s", change: "-85%" },
        { metric: "Lighthouse Score", value: "98/100", change: "+40pts" }
      ],
      github: "https://github.com/yourusername/portfolio"
    }
  };

  const project = projectDetails[projectId] || projectDetails['portfolio'];

  const sidebarItems = [
    { id: 1, title: "Dogs Breed Classifier", type: "ML", duration: "4 weeks", path: "/project/dog-breed-classifier" },
    { id: 2, title: "Portfolio Website", type: "Web", duration: "3 weeks", path: "/project/portfolio" }
  ];

  return (
    <div className="project-detail-page">
      <Header />
      
      <div className="page-layout">
        <Sidebar 
          items={sidebarItems}
          title="All Projects"
          type="projects"
        />
        
        <main className="detail-content">
          <article className="project-article">
            <header className="article-header">
              <div className="project-meta">
                <span className="project-type">{project.type}</span>
                <span className="project-duration">{project.duration}</span>
              </div>
              <h1>{project.title}</h1>
            </header>
            
            <div className="article-hero">
              <img src={project.image} alt={project.title} />
            </div>
            
            <div className="article-grid">
              <section className="article-section">
                <h2>Problem Statement</h2>
                <p>{project.problem}</p>
              </section>
              
              <section className="article-section">
                <h2>Approach</h2>
                <p>{project.approach}</p>
              </section>
              
              <section className="article-section">
                <h2>Solution</h2>
                <p>{project.solution}</p>
              </section>
              
              <section className="article-section">
                <h2>Technologies</h2>
                <div className="tech-list">
                  {project.technologies.map((tech, index) => (
                    <div key={index} className="tech-item">
                      <strong>{tech.name}</strong>: {tech.purpose}
                    </div>
                  ))}
                </div>
              </section>
            </div>
            
            <section className="results-section">
              <h2>Results</h2>
              <div className="results-grid">
                {project.results.map((result, index) => (
                  <div key={index} className="result-card">
                    <div className="result-value">{result.value}</div>
                    <div className="result-metric">{result.metric}</div>
                    <div className="result-change">{result.change}</div>
                  </div>
                ))}
              </div>
            </section>
            
            {project.github && (
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="github-link">
                  View on GitHub
                </a>
              </div>
            )}
          </article>
        </main>
      </div>
      
      <Footer />
    </div>
  );
};

export default ProjectDetailPage;