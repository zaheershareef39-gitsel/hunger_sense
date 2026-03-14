import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X, Globe } from 'lucide-react';

const Navbar = ({ onVoiceClick, onFindFoodClick, onHomeClick, onReportClick, onFeedClick, onWasteClick, onDashboardClick, onPovertyClick, onAboutClick }) => {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <div className="nav-logo" onClick={onHomeClick}>
          <span className="logo-emoji">🌾</span>
          <span className="logo-text">HungerSense</span>
        </div>

        <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop Menu */}
        <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <a href="#" onClick={(e) => { e.preventDefault(); onHomeClick(); setIsMenuOpen(false); }}>
            <span className="nav-icon">🏠</span> {t('nav.home')}
          </a>
          <a href="#" onClick={(e) => { e.preventDefault(); onFindFoodClick(); setIsMenuOpen(false); }}>
            <span className="nav-icon">🔍</span> {t('nav.findFood')}
          </a>
          <a href="#" onClick={(e) => { e.preventDefault(); onReportClick(); setIsMenuOpen(false); }}>
            <span className="nav-icon">🚨</span> {t('nav.reportCrisis')}
          </a>
          <a href="#" onClick={(e) => { e.preventDefault(); onWasteClick(); setIsMenuOpen(false); }}>
            <span className="nav-icon">♻️</span> {t('nav.foodWaste') || "Food Waste"}
          </a>
          <a href="#" onClick={(e) => { e.preventDefault(); onDashboardClick(); setIsMenuOpen(false); }}>
            <span className="nav-icon">📊</span> {t('nav.dashboard') || "Dashboard"}
          </a>
          <a href="#" onClick={(e) => { e.preventDefault(); onFeedClick(); setIsMenuOpen(false); }}>
            <span className="nav-icon">📡</span> {t('nav.crisisFeed')}
          </a>
          <a href="#" onClick={(e) => { e.preventDefault(); onVoiceClick(); setIsMenuOpen(false); }}>
            <span className="nav-icon">🎤</span> {t('nav.voiceHelp') || "Voice Help"}
          </a>
          <a href="#" onClick={(e) => { e.preventDefault(); onAboutClick(); setIsMenuOpen(false); }}>
            <span className="nav-icon">❔</span> {t('nav.about') || "About"}
          </a>
        </div>

        <div className="nav-actions">
          <button className="poverty-nav-btn pulse" onClick={onPovertyClick}>
            <span className="nav-icon">🧡</span> {t('nav.povertySupport')}
          </button>
          <div className="lang-switcher glass-panel">
            <Globe size={18} />
            <select onChange={(e) => i18n.changeLanguage(e.target.value)} value={i18n.language}>
              <option value="en">EN</option>
              <option value="hi">हि</option>
              <option value="ta">த</option>
            </select>
          </div>
        </div>
      </div>

      <style jsx>{`
        .navbar {
          height: var(--nav-height);
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          transition: var(--transition-smooth);
          background: rgba(10, 31, 20, 0.4);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          display: flex;
          align-items: center;
        }

        .navbar.scrolled {
          background: rgba(10, 31, 20, 0.85);
          height: 70px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        }

        .nav-container {
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
        }

        .nav-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          font-weight: 800;
          font-size: 24px;
          color: var(--text-white);
        }

        .logo-emoji {
          font-size: 32px;
          filter: drop-shadow(0 0 10px rgba(46, 204, 113, 0.4));
        }

        .nav-links {
          display: flex;
          gap: 16px;
        }

        .nav-links a {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-gray);
          text-decoration: none;
          transition: var(--transition-smooth);
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 12px;
          border-radius: 8px;
        }

        .nav-links a:hover {
          color: white;
          background: rgba(255, 255, 255, 0.05);
        }

        .poverty-nav-btn {
          background: rgba(234, 88, 12, 0.2) !important;
          color: #fb923c !important;
          border: 1px solid rgba(234, 88, 12, 0.4);
          box-shadow: 0 0 15px rgba(234, 88, 12, 0.1);
          font-weight: 800 !important;
        }

        .poverty-nav-btn:hover {
          background: rgba(234, 88, 12, 0.3) !important;
          box-shadow: 0 0 20px rgba(234, 88, 12, 0.2);
          transform: translateY(-2px);
        }

        .pulse {
          animation: navPulse 2s infinite;
        }

        @keyframes navPulse {
          0% { box-shadow: 0 0 0 0 rgba(234, 88, 12, 0.4); }
          70% { box-shadow: 0 0 0 10px rgba(234, 88, 12, 0); }
          100% { box-shadow: 0 0 0 0 rgba(234, 88, 12, 0); }
        }

        .nav-icon {
          font-size: 18px;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .lang-switcher {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px;
          border-radius: 50px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
        }

        .lang-switcher select {
          background: transparent;
          color: white;
          border: none;
          font-weight: 700;
          outline: none;
          cursor: pointer;
          font-family: inherit;
        }

        .menu-toggle {
          display: none;
          background: transparent;
          color: white;
          min-height: auto;
          padding: 8px;
          cursor: pointer;
        }

        @media (max-width: 1200px) {
           .nav-links { 
             display: flex;
             flex-direction: column;
             position: absolute;
             top: calc(100% + 10px);
             left: 12px;
             right: 12px;
             background: #0d2b1c;
             padding: 24px;
             border-radius: 20px;
             border: 1px solid var(--glass-border);
             box-shadow: 0 20px 40px rgba(0,0,0,0.5);
             gap: 12px;
             opacity: 0;
             visibility: hidden;
             transform: translateY(-20px);
             transition: var(--transition-smooth);
           }
           
           .nav-links.active {
             opacity: 1;
             visibility: visible;
             transform: translateY(0);
           }
           
           .nav-links a {
             font-size: 18px;
             padding: 16px;
             background: rgba(255,255,255,0.03);
           }

           .menu-toggle { display: block; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
