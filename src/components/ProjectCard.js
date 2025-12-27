import React from 'react';
import { Link } from 'react-router-dom';

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <div className="project-image">
        <img src={project.image} alt={project.title} />
        <div className="project-type">{project.type}</div>
      </div>
      
      <div className="project-content">
        <div className="project-header">
          <h3>{project.title}</h3>
          <span className="project-duration">{project.duration}</span>
        </div>
        
        <p className="project-description">{project.shortDescription}</p>
        
        <div className="project-tech">
          {project.technologies.map((tech, index) => (
            <span key={index} className="tech-tag">{tech}</span>
          ))}
        </div>
        
        <Link to={project.path} className="view-project-btn">
          View Project Details →
        </Link>
      </div>
    </div>
  );
};

export default ProjectCard;