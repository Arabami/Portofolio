import React from 'react';
import './Projects.css';

function Projects() {
  const projects = [
    { title: 'Portfolio Website', desc: 'Personal portfolio built with React', github: '#', live: '#' },
    { title: 'E-commerce App', desc: 'Shopping cart app with React and JS', github: '#', live: '#' },
    { title: 'Blog Platform', desc: 'React app for blogging and posts', github: '#', live: '#' },
  ];

  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="project-grid">
        {projects.map((proj, i) => (
          <div className="project-card" key={i}>
            <h3>{proj.title}</h3>
            <p>{proj.desc}</p>
            <div className="project-links">
              <a href={proj.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={proj.live} target="_blank" rel="noopener noreferrer">Live Demo</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
