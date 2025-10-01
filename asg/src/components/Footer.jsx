// src/components/Footer.jsx
import { FaHeart, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <p>
            Made with <FaHeart className="heart-icon" /> by Athul RAJ A K
          </p>
          <p>&copy; {currentYear} All rights reserved.</p>
        </div>
        
        <div className="footer-section">
          <div className="footer-links">
            <a href="https://github.com/athulrajak" target="_blank" rel="noopener noreferrer">
              <FaGithub />
            </a>
            <a href="https://linkedin.com/in/athulrajak" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </a>
            <a href="mailto:athulrajak@example.com">
              <FaEnvelope />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
