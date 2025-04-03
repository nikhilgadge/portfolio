import React from 'react';
import { 
  FaJs, FaReact, FaNodeJs, FaGitAlt, FaPython, 
  FaDatabase, FaDocker, FaBrain
} from 'react-icons/fa';
import { SiMongodb, SiFastapi } from 'react-icons/si';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "JavaScript", icon: <FaJs />, level: 90 },
        { name: "React.js", icon: <FaReact />, level: 85 },
        { name: "HTML/CSS", icon: null, level: 80 }
      ]
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", icon: <FaNodeJs />, level: 85 },
        { name: "FastAPI", icon: <SiFastapi />, level: 80 },
        { name: "REST APIs", icon: null, level: 90 }
      ]
    },
    {
      title: "Programming",
      skills: [
        { name: "Python", icon: <FaPython />, level: 85 },
        { name: "T-SQL", icon: <FaDatabase />, level: 75 },
        { name: "Prompt Engineering", icon: <FaBrain />, level: 90 }
      ]
    },
    {
      title: "Tools & Technologies",
      skills: [
        { name: "Git", icon: <FaGitAlt />, level: 85 },
        { name: "Docker", icon: <FaDocker />, level: 75 },
        { name: "MongoDB", icon: <SiMongodb />, level: 80 }
      ]
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="section-header">
        <h2>Skills & Expertise</h2>
        <div className="underline"></div>
      </div>
      
      <div className="skills-container">
        {skillCategories.map((category, catIndex) => (
          <div key={catIndex} className="skill-category">
            <h3>{category.title}</h3>
            
            <div className="skills-list">
              {category.skills.map((skill, index) => (
                <div key={index} className="skill-item">
                  <div className="skill-info">
                    <div className="skill-name">
                      {skill.icon && <span className="skill-icon">{skill.icon}</span>}
                      <span>{skill.name}</span>
                    </div>
                    <span className="skill-percentage">{skill.level}%</span>
                  </div>
                  
                  <div className="skill-bar">
                    <div 
                      className="skill-progress" 
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      <div className="achievements">
        <div className="section-subheader">
          <h3>Key Achievements</h3>
        </div>
        
        <div className="achievements-grid">
          <div className="achievement-card">
            <h4>AI System Development</h4>
            <p>Refined AI model accuracy through advanced prompt engineering techniques, achieving a 30% improvement in predictive performance</p>
          </div>
          
          <div className="achievement-card">
            <h4>Performance Optimization</h4>
            <p>Optimized application performance resulting in a 50% reduction in load time and improved user experience</p>
          </div>
          
          <div className="achievement-card">
            <h4>Technical Debt Reduction</h4>
            <p>Reduced technical debt by 45% through optimization of data pipelines and system architecture</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;