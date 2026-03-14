import React from 'react';
import { useTranslation } from 'react-i18next';
import { Heart, Users, Globe, ShieldCheck } from 'lucide-react';

const About = () => {
  const { t } = useTranslation();

  return (
    <div className="about-page fade-in">
      <header className="about-hero">
        <div className="parallax-bg" style={{ backgroundImage: "url('/assets/magical-book.png')" }}></div>
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <h1>{t('nav.about') || "About HungerSense"}</h1>
          <p>Ending hunger, one sense at a time. A platform built for community resilience and food security.</p>
        </div>
      </header>

      <div className="container about-main">
        <section className="mission-section">
          <div className="section-header">
            <Heart size={32} color="#ef4444" />
            <h2>Our Mission</h2>
          </div>
          <p>
            HungerSense is a zero-hunger crisis platform providing real-time data on food distribution and hunger hotspots. 
            We connect donors with those in need, using technology to bridge the gap in food security.
          </p>
        </section>

        <section className="literacy-section">
          <div className="literacy-banner">
            <div className="parallax-bg" style={{ backgroundImage: "url('/assets/magical-book.png')" }}></div>
            <div className="banner-overlay"></div>
            <div className="banner-text">
              <h3>Serving Every Community</h3>
              <p>We believe help should be accessible regardless of literacy levels. Our Voice AI and visual-first design ensure that everyone can request assistance, find work, or report a crisis with ease.</p>
            </div>
          </div>
        </section>

        <section className="values-grid">
          <div className="value-card">
            <Users size={40} className="value-icon" />
            <h4>Community-Driven</h4>
            <p>Built by the community, for the community. Every report helps us map hunger more accurately.</p>
          </div>
          <div className="value-card">
            <Globe size={40} className="value-icon" />
            <h4>Global Impact</h4>
            <p>Aligned with UN SDG 2 (Zero Hunger) to drive measurable change worldwide.</p>
          </div>
          <div className="value-card">
            <ShieldCheck size={40} className="value-icon" />
            <h4>Secure & Transparent</h4>
            <p>Ensuring that every donation reaches its destination and every cry for help is heard.</p>
          </div>
        </section>
      </div>

      <style jsx>{`
        .about-page {
          padding-bottom: 80px;
          font-family: 'Outfit', sans-serif;
        }
        .about-hero {
          position: relative;
          height: 400px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          color: white;
          text-align: center;
        }
        .parallax-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 120%;
          background-size: cover;
          background-position: center;
          z-index: -2;
          transform: translateY(0);
        }
        .hero-overlay {
          position: absolute;
          inset: 0;
          background: rgba(10, 31, 20, 0.7);
          z-index: -1;
        }
        .hero-content h1 {
          font-size: 48px;
          font-weight: 900;
          margin-bottom: 20px;
        }
        .hero-content p {
          font-size: 20px;
          max-width: 600px;
          margin: 0 auto;
          opacity: 0.9;
        }

        .about-main {
          margin-top: 60px;
        }
        .section-header {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 25px;
        }
        .section-header h2 {
          font-size: 32px;
          font-weight: 800;
        }
        .mission-section p {
          font-size: 18px;
          line-height: 1.6;
          color: #475569;
          margin-bottom: 60px;
        }

        .literacy-section {
          margin-bottom: 60px;
        }
        .literacy-banner {
          position: relative;
          height: 300px;
          border-radius: 24px;
          overflow: hidden;
          display: flex;
          align-items: center;
          padding: 40px;
          color: white;
        }
        .banner-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, rgba(10, 31, 20, 0.9) 0%, rgba(10, 31, 20, 0.4) 100%);
          z-index: -1;
        }
        .banner-text {
          max-width: 500px;
        }
        .banner-text h3 {
          font-size: 28px;
          font-weight: 800;
          margin-bottom: 15px;
        }
        .banner-text p {
          font-size: 16px;
          line-height: 1.5;
          opacity: 0.9;
        }

        .values-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 30px;
        }
        .value-card {
          background: white;
          padding: 40px;
          border-radius: 20px;
          text-align: center;
          box-shadow: 0 10px 25px rgba(0,0,0,0.05);
          border: 1px solid #f1f5f9;
        }
        .value-icon {
          color: #2ecc71;
          margin-bottom: 20px;
        }
        .value-card h4 {
          font-size: 22px;
          font-weight: 800;
          margin-bottom: 15px;
          color: #1e293b;
        }
        .value-card p {
          color: #64748b;
          line-height: 1.5;
        }

        @media (max-width: 768px) {
          .about-hero { height: 300px; }
          .hero-content h1 { font-size: 32px; }
          .hero-content p { font-size: 16px; }
          .literacy-banner { height: auto; text-align: center; justify-content: center; }
          .banner-overlay { background: rgba(10, 31, 20, 0.8); }
        }
      `}</style>
    </div>
  );
};

export default About;
