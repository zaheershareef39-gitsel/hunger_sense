import { useTranslation } from 'react-i18next';
import React from 'react';

const Hero = ({ onFindFoodClick, onReportClick, onDashboardClick, onPovertyClick }) => {
  const { t } = useTranslation();

  return (
    <section className="hero">
      {/* Dynamic Background Elements */}
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>
      
      <div className="container hero-container">
        <div className="hero-content">
          <div className="badge fade-in">🌍 Goal: Zero Hunger 2030</div>
          <h1 className="hero-headline fade-in" style={{ animationDelay: '0.2s' }}>
            {t('hero.title')}
          </h1>
          <p className="hero-subtext fade-in" style={{ animationDelay: '0.4s' }}>
            {t('hero.subtitle')}
          </p>
          <div className="hero-ctas fade-in" style={{ animationDelay: '0.6s' }}>
            <button className="cta-primary" onClick={onPovertyClick}>
              <span>🧡</span> {t('hero.getHelp')}
            </button>
            <button className="cta-secondary" onClick={onReportClick}>
              <span>🚨</span> {t('hero.startDonating')}
            </button>
          </div>
        </div>

        {/* Floating Windows / Stats Cards */}
        <div className="floating-windows">
          <FloatingCard 
            emoji="🍱" 
            title="1.2M+ Meals" 
            desc="Distributed this month across 12 countries."
            delay="0s"
            drift="6s"
          />
          <FloatingCard 
            emoji="🚨" 
            title="Real-time Alerts" 
            desc="Detecting hunger hotspots via AI analysis."
            delay="1.5s"
            drift="8s"
          />
          <FloatingCard 
            emoji="🌍" 
            title="Global SDG 02" 
            desc="Join the community to end world hunger."
            delay="3s"
            drift="7s"
          />
        </div>
      </div>

      <div className="counter-strip glass-panel">
        <div className="container counter-container">
          <CounterItem count="735M" label="Hunger Affected" />
          <CounterItem count="800M" label="Extreme Poverty" />
          <CounterItem count="120M" label="Displaced" />
        </div>
      </div>

      <style jsx>{`
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
          padding: 100px 0 150px;
          overflow: hidden;
        }
        
        .bg-blob {
          position: absolute;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(46, 204, 113, 0.15) 0%, transparent 70%);
          filter: blur(80px);
          z-index: -1;
          animation: drift 20s infinite ease-in-out;
        }
        .blob-1 { top: -100px; right: -100px; }
        .blob-2 { bottom: -100px; left: -100px; animation-delay: -5s; }

        .hero-container {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 60px;
          align-items: center;
        }

        .badge {
          display: inline-block;
          padding: 8px 20px;
          background: rgba(46, 204, 113, 0.15);
          color: var(--accent-green);
          border-radius: 50px;
          font-weight: 700;
          font-size: 14px;
          margin-bottom: 24px;
          border: 1px solid rgba(46, 204, 113, 0.3);
        }

        .hero-headline {
          font-size: clamp(48px, 6vw, 84px);
          line-height: 1;
          margin-bottom: 30px;
          background: linear-gradient(to bottom right, #fff 40%, rgba(255,255,255,0.4));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-subtext {
          font-size: clamp(18px, 2.5vw, 24px);
          margin-bottom: 48px;
          color: var(--text-gray);
          max-width: 600px;
        }

        .hero-ctas {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }

        .cta-primary {
          background: white;
          color: black;
          font-size: 20px;
          padding: 0 40px;
          height: 64px;
          border-radius: 16px;
          gap: 12px;
        }

        .cta-secondary {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          color: white;
          font-size: 20px;
          padding: 0 40px;
          height: 64px;
          border-radius: 16px;
          backdrop-filter: blur(10px);
          gap: 12px;
        }

        .floating-windows {
          display: flex;
          flex-direction: column;
          gap: 24px;
          position: relative;
        }

        .counter-strip {
          position: absolute;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          width: calc(100% - 48px);
          max-width: var(--container-width);
          padding: 30px;
          border-radius: 32px;
          z-index: 10;
        }

        .counter-container {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 40px;
        }

        @media (max-width: 1024px) {
          .hero-container {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .hero-subtext { margin-inline: auto; }
          .hero-ctas { justify-content: center; }
          .floating-windows { display: none; }
          .counter-container { gap: 20px; }
        }
      `}</style>
    </section>
  );
};

const FloatingCard = ({ emoji, title, desc, delay, drift }) => (
  <div className="floating-card glass-panel" style={{ animationDelay: delay, animationDuration: drift }}>
    <span className="card-emoji">{emoji}</span>
    <div className="card-content">
      <h4>{title}</h4>
      <p>{desc}</p>
    </div>
    <style jsx>{`
      .floating-card {
        padding: 24px;
        display: flex;
        gap: 16px;
        align-items: center;
        animation: float infinite ease-in-out;
        transition: transform 0.3s ease;
        max-width: 320px;
      }
      .floating-card:hover {
        transform: scale(1.05) translateX(10px) !important;
        border-color: rgba(46, 204, 113, 0.5);
      }
      .card-emoji { font-size: 32px; }
      .card-content h4 { font-size: 18px; margin-bottom: 4px; color: white; }
      .card-content p { font-size: 14px; color: var(--text-gray); font-weight: 500; }
    `}</style>
  </div>
);

const CounterItem = ({ count, label }) => (
  <div className="counter-item">
    <div className="counter-number">{count}</div>
    <div className="counter-label">{label}</div>
    <style jsx>{`
      .counter-number {
        font-size: 42px;
        font-weight: 800;
        color: var(--accent-green);
        line-height: 1;
        margin-bottom: 8px;
      }
      .counter-label {
        font-size: 14px;
        text-transform: uppercase;
        letter-spacing: 2px;
        color: var(--text-muted);
        font-weight: 600;
      }
    `}</style>
  </div>
);

export default Hero;
