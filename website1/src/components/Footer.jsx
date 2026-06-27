import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <div className="footer-logo">
            <img src="/images/e0839ff574213e6f35b3899ebf1fc597.avif" alt="Logo" className="footer-logo-img" />
            <span className="footer-logo-text">Foodie</span>
          </div>
          <p className="copyright">© 2026 Bundl Technologies Pvt. Ltd</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
