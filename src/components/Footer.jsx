import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <p>HungerSense © 2025 | Powered by Community | SDG 02</p>
      </div>
      <style jsx>{`
        .footer {
          background-color: #0d2a1a;
          padding: 40px 0;
          text-align: center;
          color: var(--text-gray);
          border-top: 1px solid rgba(255,255,255,0.1);
        }
        .footer-container p {
          font-size: 16px;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
