import React, { useState } from 'react';

const Experience = () => {
  const [activeTab, setActiveTab] = useState(0);
  
  const experiences = [
    {
      company: "Foundever",
      position: "Programming Analyst",
      period: "08/2021 - Present",
      location: "Mumbai",
      description: [
        "Developed AI-driven applications using React.js, Node.js, and Python, creating an intelligent call center transcript analysis system that improved agent performance by 40%.",
        "Built responsive React.js interfaces and implemented advanced prompt engineering techniques with ChatGPT API, developing intelligent machine learning models that enhanced customer engagement solutions by 35%.",
        "Designed robust backend architectures with FastAPI and Pandas, implementing efficient data processing pipelines that optimized system performance and reduced technical debt by 45%."
      ]
    },
    {
      company: "Omvsab IT Solutions",
      position: "Software Developer",
      period: "06/2020 - 08/2021",
      location: "Pune",
      description: [
        "Designed and developed a web application using React.js resulting in a 25% increase in user engagement.",
        "Designed and implemented unit testing resulting in a 70% increase in code coverage.",
        "Improved application stability, reducing downtime by 30%, resulting in higher user satisfaction."
      ]
    }
  ];

  return (
    <section id="experience" className="experience">
      <div className="section-header">
        <h2>Work Experience</h2>
        <div className="underline"></div>
      </div>
      
      <div className="experience-container">
        <div className="tabs">
          {experiences.map((exp, index) => (
            <button 
              key={index}
              className={`tab-btn ${activeTab === index ? 'active' : ''}`}
              onClick={() => setActiveTab(index)}
            >
              {exp.company}
            </button>
          ))}
        </div>
        
        <div className="tab-content">
          <h3>{experiences[activeTab].position} <span className="highlight">@ {experiences[activeTab].company}</span></h3>
          <p className="period">{experiences[activeTab].period} | {experiences[activeTab].location}</p>
          
          <ul className="responsibilities">
            {experiences[activeTab].description.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Experience;