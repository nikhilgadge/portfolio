import React from 'react';
import { FaCode, FaLaptopCode, FaRobot, FaServer } from 'react-icons/fa';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="section-header">
        <h2>About Me</h2>
        <div className="underline"></div>
      </div>
      
      <div className="about-content">
        <div className="about-text">
          <p>
            I'm an experienced software developer with 4 years in designing AI-driven
            applications and high-performance solutions. My passion lies in building
            innovative systems that solve real-world problems through technology.
          </p>
          <p>
            With expertise in JavaScript, React.js, Node.js, Python, and modern frameworks,
            I specialize in creating robust applications and AI-powered tools that enhance
            user experiences and business operations.
          </p>
          <p>
            I'm committed to continuous learning and staying at the forefront of AI and
            software development technologies.
          </p>
        </div>
        
        <div className="skills-cards">
          <div className="skill-card">
            <div className="skill-icon">
              <FaLaptopCode />
            </div>
            <h3>Frontend Development</h3>
            <p>Creating responsive and intuitive user interfaces with React.js</p>
          </div>
          
          <div className="skill-card">
            <div className="skill-icon">
              <FaServer />
            </div>
            <h3>Backend Architecture</h3>
            <p>Building robust systems with Node.js, FastAPI, and efficient data pipelines</p>
          </div>
          
          <div className="skill-card">
            <div className="skill-icon">
              <FaRobot />
            </div>
            <h3>AI Applications</h3>
            <p>Developing intelligent solutions with OpenAI API and prompt engineering</p>
          </div>
          
          <div className="skill-card">
            <div className="skill-icon">
              <FaCode />
            </div>
            <h3>Data Processing</h3>
            <p>Optimizing data workflows with Python, Pandas, and NLP techniques</p>
          </div>
          <div className="skill-card">
            <div className="skill-icon">
              <FaServer />
            </div>
            <h3>Database</h3>
            <p>Building robust Databases </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;