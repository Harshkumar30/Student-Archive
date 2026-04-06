import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <span className="footer-title">Student Archive</span>
          <p className="footer-text">
            Archiving student excellence and academic research for future generations.
          </p>
        </div>
        <div className="footer-section">
          <span className="footer-title">Navigate</span>
          <ul className="footer-links">
            <li><a href="#">Archive Gallery</a></li>
            <li><a href="#">Library Access</a></li>
            <li><a href="#">Contact Registrar</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <span className="footer-title">Foundation</span>
          <p className="footer-text">
            © 2026 Digital Student Archive. <br /> All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
