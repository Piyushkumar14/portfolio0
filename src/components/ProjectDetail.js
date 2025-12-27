import React from 'react';

const ProjectDetail = ({ project }) => {
  return (
    <article className="project-detail">
      <header className="project-header">
        <div className="project-meta">
          <span className="project-type">{project.type}</span>
          <span className="project-duration">{project.duration}</span>
        </div>
        <h1 className="project-title">{project.title}</h1>
        <div className="project-links">
          {project.liveLink && (
            <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="btn live-btn">
              🌐 Live Demo
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn github-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
              View Code
            </a>
          )}
        </div>
      </header>

      <div className="project-hero-image">
        <img src={project.image} alt={project.title} />
      </div>

      <div className="project-content">
        <section className="project-section">
          <h2>📋 Project Overview</h2>
          <p className="overview-text">{project.overview}</p>
        </section>

        <div className="project-grid">
          <section className="project-section problem-section">
            <div className="section-icon">🎯</div>
            <h3>The Problem</h3>
            <p>{project.problem}</p>
            {project.problemDetails && (
              <ul>
                {project.problemDetails.map((detail, index) => (
                  <li key={index}>{detail}</li>
                ))}
              </ul>
            )}
          </section>

          <section className="project-section approach-section">
            <div className="section-icon">🔧</div>
            <h3>My Approach</h3>
            <p>{project.approach}</p>
            {project.approachSteps && (
              <ol>
                {project.approachSteps.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            )}
          </section>

          <section className="project-section solution-section">
            <div className="section-icon">✨</div>
            <h3>The Solution</h3>
            <p>{project.solution}</p>
            {project.solutionFeatures && (
              <ul>
                {project.solutionFeatures.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            )}
          </section>

          <section className="project-section results-section">
            <div className="section-icon">📊</div>
            <h3>Results & Impact</h3>
            <div className="results-grid">
              {project.results.map((result, index) => (
                <div key={index} className="result-card">
                  <div className="result-value">{result.value}</div>
                  <div className="result-label">{result.metric}</div>
                  <div className="result-improvement">{result.improvement}</div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="project-section tech-section">
          <h3>🛠 Technology Stack</h3>
          <div className="tech-grid">
            {project.technologies.map((tech, index) => (
              <div key={index} className="tech-item">
                <div className="tech-name">{tech.name}</div>
                <div className="tech-purpose">{tech.purpose}</div>
              </div>
            ))}
          </div>
        </section>

        {project.learnings && (
          <section className="project-section learnings-section">
            <h3>📚 Key Learnings</h3>
            <div className="learnings-list">
              {project.learnings.map((learning, index) => (
                <div key={index} className="learning-card">
                  <h4>{learning.title}</h4>
                  <p>{learning.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
};

export default ProjectDetail;