import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
// import Sidebar from '../components/Sidebar';
import ProjectCard from '../components/ProjectCard';
import '../App.css';

const ProjectsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const projects = [
    {
      id: 1,
      title: "Dogs Breed Classifier",
      shortDescription: "ML model with 92% accuracy for breed identification",
      type: "Machine Learning",
      duration: "4 weeks",
      technologies: ["Python", "TensorFlow", "OpenCV"],
      image: "/dog.jpg",
      path: "/project/dog-breed-classifier"
    },
    {
      id: 2,
      title: "Portfolio Website",
      shortDescription: "Modern responsive portfolio with case studies",
      type: "Web Development",
      duration: "3 weeks",
      technologies: ["React", "CSS3", "Netlify"],
      image: "/portfolio.jpg",
      path: "/project/portfolio"
    }
  ];

  // const sidebarItems = projects.map(proj => ({
  //   id: proj.id,
  //   title: proj.title,
  //   type: proj.type,
  //   duration: proj.duration,
  //   path: proj.path
  // }));

  return (
    <div className="projects-page">
      <Header />
      
      <div className="page-layout">
        {/* <Sidebar 
          items={sidebarItems}
          title="Projects"
          type="projects"
        /> */}
        
        <main className="main-content">
          <div className="page-header">
            <h1>Projects</h1>
            <p className="page-subtitle">Technical implementations and solutions</p>
          </div>
          
          <div className="category-filter">
            <button 
              className={`filter-btn ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              All
            </button>
            <button 
              className={`filter-btn ${selectedCategory === 'ml' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('ml')}
            >
              Machine Learning
            </button>
            <button 
              className={`filter-btn ${selectedCategory === 'web' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('web')}
            >
              Web Development
            </button>
          </div>
          
          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard 
                key={project.id}
                project={project}
              />
            ))}
          </div>
        </main>
      </div>
      
      <Footer />
    </div>
  );
};

export default ProjectsPage;