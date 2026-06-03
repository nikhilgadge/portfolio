import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, animate } from 'framer-motion';
import {
  FaJs, FaReact, FaNodeJs, FaGitAlt, FaPython,
  FaDatabase, FaDocker, FaBrain
} from 'react-icons/fa';
import { SiMongodb, SiFastapi } from 'react-icons/si';

function AnimatedCounter({ target, inView }) {
  const [display, setDisplay] = useState(0);
  const motionVal = useMotionValue(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(motionVal, target, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
    });
    const unsub = motionVal.on('change', v => setDisplay(Math.round(v)));
    return () => { controls.stop(); unsub(); };
  }, [inView, target, motionVal]);

  return <span>{display}%</span>;
}

function SkillItem({ skill, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      className="skill-item"
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="skill-info">
        <div className="skill-name">
          {skill.icon && <span className="skill-icon">{skill.icon}</span>}
          <span>{skill.name}</span>
        </div>
        <span className="skill-percentage">
          <AnimatedCounter target={skill.level} inView={inView} />
        </span>
      </div>

      <div className="skill-bar">
        <motion.div
          className="skill-progress"
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{
            duration: 1.4,
            delay: index * 0.08 + 0.1,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{ originX: 0 }}
        />
      </div>
    </motion.div>
  );
}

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
                <SkillItem
                  key={index}
                  skill={skill}
                  index={index + catIndex * 3}
                />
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
