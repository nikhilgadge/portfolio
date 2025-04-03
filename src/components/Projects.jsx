import React, { useState } from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
  const [activeProject, setActiveProject] = useState(null);
  
  const projects = [
    {
      id: 1,
      title: "Call Center Transcript Analysis",
      description: "An AI-driven solution to assess agent performance from call transcripts. The system processes raw transcript data, providing actionable insights for customer support teams.",
      technologies: ["Python", "Pandas", "FastAPI", "OpenAI API", "NLP"],
      points: [
        "Processed and segmented raw transcript data for actionable insights",
        "Designed prompt-based systems using OpenAI API for performance evaluation",
        "Implemented data cleaning, attribute processing, and testing for enhanced accuracy",
        "Delivered a scalable solution for real-time customer support analysis"
      ],
      image: "/projects/transcript-analysis.jpg"
    },
    {
      id: 2,
      title: "AI Support Chatbot",
      description: "An intelligent chatbot to automate customer support and improve response efficiency, leveraging NLP-driven intent recognition and entity extraction.",
      technologies: ["Python", "FastAPI", "Hugging Face", "OpenAI API", "React.js"],
      points: [
        "Designed and implemented NLP-driven intent recognition and entity extraction",
        "Integrated with backend systems to provide real-time responses",
        "Leveraged OpenAI GPT models for dynamic and human-like conversations",
        "Reduced support ticket volume by automating common inquiries"
      ],
      image: "/projects/ai-chatbot.jpg"
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="section-header">
        <h2>Featured Projects</h2>
        <div className="underline"></div>
      </div>
      
      <div className="projects-grid">
        {projects.map(project => (
          <div 
            key={project.id} 
            className="project-card"
            onMouseEnter={() => setActiveProject(project.id)}
            onMouseLeave={() => setActiveProject(null)}
          >
            <div className="project-image">
              <img src={project.image} alt={project.title} />
              <div className={`project-overlay ${activeProject === project.id ? 'active' : ''}`}>
                <div className="project-links">
                  <a href="#" className="project-link">
                    <FaGithub />
                  </a>
                  <a href="#" className="project-link">
                    <FaExternalLinkAlt />
                  </a>
                </div>
              </div>
            </div>
            
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              
              <ul className="project-points">
                {project.points.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
              
              <div className="tech-stack">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;