import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import Typewriter from 'typewriter-effect';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1>Hello, I'm <span className="highlight">Nikhil Gadge</span></h1>
          <div className="typewriter">
            <Typewriter
              options={{
                strings: [
                  'Software Developer',
                  'AI Application Designer',
                  'Frontend Developer',
                  'Backend Architect'
                ],
                autoStart: true,
                loop: true,
              }}
            />
          </div>
          <p>Building intelligent software solutions with JavaScript, React.js, and Python.</p>
          
          <div className="hero-buttons">
            <a href="#contact" className="btn primary-btn">Get in Touch</a>
            <a href="#projects" className="btn secondary-btn">View My Work</a>
          </div>
          
          <div className="social-links">
            <a href="https://github.com/nikhilgadge" target="_blank" rel="noopener noreferrer">
              <FaGithub />
            </a>
            <a href="https://linkedin.com/in/nikhilgadge" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </a>
            <a href="mailto:nikhilgadge1111@gmail.com">
              <FaEnvelope />
            </a>
          </div>
        </div>
        
        <div className="hero-image">
          <div className="blob-animation"></div>
          <img src="/profile-pic.png" alt="Nikhil Gadge" />
        </div>
      </div>
      
      <div className="scroll-indicator">
        <div className="mouse"></div>
        <p>Scroll Down</p>
      </div>
    </section>
  );
};

export default Hero;