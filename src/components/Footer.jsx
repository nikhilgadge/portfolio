import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">
          <h3>Nikhil Gadge</h3>
          <p>Software Developer | AI Specialist</p>
        </div>
        
        <div className="footer-social">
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
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Nikhil Gadge. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;