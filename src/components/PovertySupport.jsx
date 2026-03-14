import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, Briefcase, Plus, Phone, MapPin, 
  BookOpen, IndianRupee, Home, Shield, 
  Volume2, Navigation, Star, MessageCircle,
  Cross, Info, Users, Award, ExternalLink
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

const PovertySupport = () => {
  const { t, i18n } = useTranslation();
  const [activeSection, setActiveSection] = useState(null);
  const [location, setLocation] = useState(null);
  const [jobFilter, setJobFilter] = useState('all');
  const scrollRefs = {
    food: useRef(null),
    job: useRef(null),
    health: useRef(null),
    money: useRef(null)
  };

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-100px 0px -50% 0px',
      threshold: 0
    };

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.dataset.section);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    Object.entries(scrollRefs).forEach(([key, ref]) => {
      if (ref.current) {
        ref.current.dataset.section = key;
        observer.observe(ref.current);
      }
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (section) => {
    scrollRefs[section].current?.scrollIntoView({ behavior: 'smooth' });
    setActiveSection(section);
  };

  const handleReadAloud = () => {
    const textToRead = document.querySelector('.poverty-page-content').innerText;
    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.lang = i18n.language === 'hi' ? 'hi-IN' : i18n.language === 'ta' ? 'ta-IN' : 'en-US';
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  const schemes = [
    { id: 'pmgkay', name: t('poverty.schemes.pmgkay'), desc: t('poverty.schemes.pmgkay_desc'), category: 'food', color: '#dcfce7', sdg: 'SDG 02' },
    { id: 'pmay', name: t('poverty.schemes.pmay'), desc: t('poverty.schemes.pmay_desc'), category: 'housing', color: '#fef9c3', sdg: 'SDG 11' },
    { id: 'ayushman', name: t('poverty.schemes.ayushman'), desc: t('poverty.schemes.ayushman_desc'), category: 'health', color: '#dbeafe', sdg: 'SDG 03' },
    { id: 'mgnrega', name: t('poverty.schemes.mgnrega'), desc: t('poverty.schemes.mgnrega_desc'), category: 'job', color: '#ffedd5', sdg: 'SDG 08' },
    { id: 'pmjdy', name: t('poverty.schemes.pmjdy'), desc: t('poverty.schemes.pmjdy_desc'), category: 'money', color: '#f3e8ff', sdg: 'SDG 01' },
    { id: 'nsap', name: t('poverty.schemes.nsap'), desc: t('poverty.schemes.nsap_desc'), category: 'money', color: '#fce7f3', sdg: 'SDG 10' },
  ];

  const jobs = [
    { title: 'Construction Helper', pay: '₹600/day', loc: 'Downtown Area', type: 'daily', phone: '9876543210' },
    { title: 'Cleaning Staff', pay: '₹450/day', loc: 'Metro Station', type: 'part-time', phone: '8765432109' },
    { title: 'Farm Labor', pay: '₹500/day', loc: 'Outskirts', type: 'daily', phone: '7654321098' },
    { title: 'Delivery Work', pay: '₹800/day', loc: 'Kaveri Nagar', type: 'full-time', phone: '6543210987' },
    { title: 'Domestic Helper', pay: '₹400/day', loc: 'Green Park', type: 'part-time', phone: '5432109876' },
  ];

  const healthCamps = [
    { name: 'General Health Checkup', date: 'Oct 25', loc: 'Community Center', services: 'Fever, Cough, B.P.', free: true },
    { name: 'Eye Checkup Drive', date: 'Oct 28', loc: 'Govt. School', services: 'Vision Test, Free Specs', free: true },
    { name: 'Vaccination Drive', date: 'Nov 02', loc: 'Town Hall', services: 'COVID, Polio', free: true },
  ];

  const skillPrograms = [
    { name: 'Basic Tailoring', duration: '3 Months', org: 'NGO Sahaya', free: true },
    { name: 'Mobile Repairing', duration: '2 Months', org: 'Skill India Hub', free: true },
    { name: 'Basic Computer', duration: '1 Month', org: 'Digital Saksharta', free: true },
  ];

  return (
    <div className="poverty-page-content">
      {/* 1. Welcoming Banner */}
      <section className="poverty-banner">
        <div className="banner-content">
          <h1>{t('poverty.title')}</h1>
          <p>{t('poverty.subtitle')}</p>
          <button className="read-aloud-btn" onClick={handleReadAloud}>
            <Volume2 size={24} /> {t('poverty.readAloud')}
          </button>
        </div>
      </section>

      {/* 1a. Sticky Sub-Nav */}
      <div className="poverty-sub-nav sticky glass-panel">
        <div className="sub-nav-container">
          <button 
            className={`sub-nav-item ${activeSection === 'food' ? 'active' : ''}`} 
            onClick={() => scrollToSection('food')}
          >
            <span className="nav-emoji">🍽️</span>
            <span className="nav-label">{t('poverty.categories.food')}</span>
          </button>
          <button 
            className={`sub-nav-item ${activeSection === 'job' ? 'active' : ''}`} 
            onClick={() => scrollToSection('job')}
          >
            <span className="nav-emoji">💼</span>
            <span className="nav-label">{t('poverty.categories.job')}</span>
          </button>
          <button 
            className={`sub-nav-item ${activeSection === 'health' ? 'active' : ''}`} 
            onClick={() => scrollToSection('health')}
          >
            <span className="nav-emoji">🏥</span>
            <span className="nav-label">{t('poverty.categories.health')}</span>
          </button>
          <button 
            className={`sub-nav-item ${activeSection === 'money' ? 'active' : ''}`} 
            onClick={() => scrollToSection('money')}
          >
            <span className="nav-emoji">₹</span>
            <span className="nav-label">{t('poverty.categories.money')}</span>
          </button>
        </div>
      </div>

      {/* 2. Quick Category grid (2x2) */}
      <section className="quick-help-grid">
        <h2 className="section-title">{t('common.iNeedHelp')}</h2>
        <div className="category-grid">
          <div className="cat-card food" onClick={() => scrollToSection('food')}>
            <span className="huge-emoji">🍽️</span>
            <label>{t('poverty.categories.food')}</label>
          </div>
          <div className="cat-card job" onClick={() => scrollToSection('job')}>
            <span className="huge-emoji">💼</span>
            <label>{t('poverty.categories.job')}</label>
          </div>
          <div className="cat-card health" onClick={() => scrollToSection('health')}>
            <span className="huge-emoji">🏥</span>
            <label>{t('poverty.categories.health')}</label>
          </div>
          <div className="cat-card money" onClick={() => scrollToSection('money')}>
            <span className="huge-emoji">₹</span>
            <label>{t('poverty.categories.money')}</label>
          </div>
        </div>
      </section>

      {/* 3. Government Schemes Section */}
      <section className="schemes-section" ref={scrollRefs.food}>
        <div className="section-header">
          <IndianRupee size={32} />
          <h2>{t('poverty.schemes.title')}</h2>
        </div>
        <div className="schemes-grid">
          {schemes.map((scheme) => (
            <div key={scheme.id} className="scheme-card" style={{ backgroundColor: scheme.color }}>
              <div className="scheme-badge">{scheme.sdg}</div>
              <h3>{scheme.name}</h3>
              <p>{scheme.desc}</p>
              <div className="scheme-footer">
                <span className="eligibility">For: Low income families</span>
                <button className="apply-btn">{t('poverty.schemes.apply')}</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Jobs Section */}
      <section className="jobs-section" ref={scrollRefs.job}>
        <div className="section-hero-banner" style={{ backgroundImage: "url('/assets/jobs-banner.png')" }}>
          <div className="banner-overlay"></div>
          <h2 className="banner-title">Find Work Near You</h2>
        </div>
        <div className="section-header">
          <Briefcase size={32} />
          <h2>{t('poverty.jobs.title')}</h2>
        </div>
        <div className="job-controls">
          <div className="location-box">
             <input type="text" placeholder="Your area..." />
             <button className="loc-btn"><Navigation size={20} /> {t('poverty.jobs.useLocation')}</button>
          </div>
          <div className="job-filters">
            <button className="filter-pill active">{t('poverty.jobs.dailyWage')}</button>
            <button className="filter-pill">{t('poverty.jobs.partTime')}</button>
            <button className="filter-pill">{t('poverty.jobs.fullTime')}</button>
            <button className="filter-pill">{t('poverty.jobs.wfh')}</button>
          </div>
        </div>
        <div className="jobs-list">
          {jobs.map((job, idx) => (
            <div key={idx} className="job-card glass-panel">
              <div className="job-main">
                <div className="job-title-row">
                  <h3>{job.title}</h3>
                  <span className="job-pay">{job.pay}</span>
                </div>
                <div className="job-meta">
                   <p><MapPin size={16} /> {job.loc}</p>
                   <p><Phone size={16} /> {job.phone}</p>
                </div>
              </div>
              <button className="apply-job-btn">{t('poverty.jobs.applyNow')}</button>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Health Camps */}
      <section className="health-section" ref={scrollRefs.health}>
        <div className="section-hero-banner water-parallax" style={{ backgroundImage: "url('/assets/water-droplet.png')" }}>
          <div className="banner-overlay"></div>
          <h2 className="banner-title">Clean Water & Health Camps</h2>
        </div>
        <div className="section-header">
          <Plus size={32} color="#ef4444" />
          <h2>{t('poverty.health.title')}</h2>
        </div>
        <div className="events-grid">
          {healthCamps.map((camp, idx) => (
            <div key={idx} className="event-card glass-panel">
              <div className="event-date">
                <span className="month">{camp.date.split(' ')[0]}</span>
                <span className="day">{camp.date.split(' ')[1]}</span>
              </div>
              <div className="event-info">
                <h3>{camp.name}</h3>
                <p>📍 {camp.loc}</p>
                <p className="services">Services: {camp.services}</p>
                <div className="event-badge">SDG 03 - Health</div>
              </div>
              <button className="attend-btn">
                {camp.free ? t('poverty.health.free') : t('poverty.health.subsidized')} - {t('poverty.health.attend')}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Emergency Assistance */}
      <section className="emergency-section" ref={scrollRefs.money}>
        <div className="section-header">
          <Shield size={32} color="#dc2626" />
          <h2>{t('poverty.emergency.title')}</h2>
        </div>
        <div className="emergency-grid">
           <div className="emergency-card crisis-box">
              <h3>Police Help</h3>
              <p>For immediate safety and crime reports.</p>
              <a href="tel:100" className="call-box">100</a>
           </div>
           <div className="emergency-card crisis-box">
              <h3>Ambulance</h3>
              <p>Medical emergency and accidents.</p>
              <a href="tel:108" className="call-box">108</a>
           </div>
           <div className="emergency-card crisis-box">
              <h3>Legal Aid</h3>
              <p>Free lawyers for poor individuals.</p>
              <a href="tel:15100" className="call-box">15100</a>
           </div>
        </div>
      </section>

      {/* 7. Skill Training */}
      <section className="skills-section">
         <div className="section-header">
            <BookOpen size={32} />
            <h2>{t('poverty.skills.title')}</h2>
         </div>
         <div className="skill-grid">
            {skillPrograms.map((prog, idx) => (
              <div key={idx} className="skill-card glass-panel">
                <div className="sdg-note">SDG 08 - Decent Work</div>
                <h3>{prog.name}</h3>
                <p>⌛ Duration: {prog.duration}</p>
                <p>🏛️ By: {prog.org}</p>
                <button className="enroll-btn">{t('poverty.skills.enroll')}</button>
              </div>
            ))}
         </div>
      </section>

      {/* 8. Community Stories */}
      <section className="stories-section">
         <div className="section-header">
            <Users size={32} />
            <h2>{t('poverty.stories.title')}</h2>
         </div>
         <div className="stories-grid">
            <div className="story-card glass-panel">
               <div className="story-header">
                  <div className="avatar">RK</div>
                  <div>
                    <h4>Rajesh Kumar</h4>
                    <p>Kanpur, India</p>
                  </div>
               </div>
               <p>"I was searching for work for 2 months. Through HungerSense, I found a daily wage job at a construction site nearby. Now I can feed my family."</p>
            </div>
            <div className="story-card glass-panel">
               <div className="story-header">
                  <div className="avatar">AM</div>
                  <div>
                    <h4>Anita Mahto</h4>
                    <p>Ranchi, India</p>
                  </div>
               </div>
               <p>"Learning tailoring through the free skill camp changed my life. I now run a small shop from home and earn regularly."</p>
            </div>
         </div>
      </section>

      <style jsx>{`
        .poverty-page-content {
          padding-bottom: 50px;
          font-family: 'Outfit', sans-serif;
        }

        .poverty-banner {
          background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
          color: white;
          padding: 60px 20px;
          text-align: center;
          margin-bottom: 40px;
        }

        .poverty-banner h1 {
          font-size: 48px;
          font-weight: 900;
          margin-bottom: 15px;
        }

        .poverty-banner p {
          font-size: 20px;
          opacity: 0.9;
          max-width: 600px;
          margin: 0 auto 30px;
        }

        .poverty-sub-nav {
          position: sticky;
          top: 70px; /* Offset for main navbar */
          z-index: 900;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(15px);
          border-bottom: 2px solid #eee;
          margin-bottom: 30px;
        }

        .sub-nav-container {
          display: flex;
          justify-content: space-around;
          max-width: 1000px;
          margin: 0 auto;
          padding: 10px 0;
        }

        .sub-nav-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          background: transparent;
          color: #333;
          border-radius: 12px;
          padding: 8px 15px;
          transition: var(--transition-smooth);
        }

        .sub-nav-item.active {
          background: #ea580c;
          color: white;
        }

        .sub-nav-item.active .nav-emoji { filter: none; }

        .nav-emoji { font-size: 24px; }
        .nav-label { font-size: 12px; font-weight: 800; text-transform: uppercase; }

        .read-aloud-btn {
          background: white;
          color: #ea580c;
          padding: 12px 30px;
          border-radius: 50px;
          font-weight: 900;
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 0 auto;
          box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        }

        .section-title {
          font-size: 32px;
          font-weight: 900;
          text-align: center;
          margin-bottom: 25px;
        }

        .category-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          max-width: 600px;
          margin: 0 auto 60px;
          padding: 0 20px;
        }

        .cat-card {
          height: 180px;
          border-radius: 25px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: transform 0.2s ease;
          box-shadow: 0 10px 20px rgba(0,0,0,0.1);
          color: white;
        }

        .cat-card:active { transform: scale(0.95); }
        .cat-card.food { background: #16a34a; }
        .cat-card.job { background: #ea580c; }
        .cat-card.health { background: #2563eb; }
        .cat-card.money { background: #9333ea; }

        .huge-emoji { font-size: 60px; margin-bottom: 10px; }
        .cat-card label { font-size: 24px; font-weight: 900; text-transform: uppercase; }
        
        .section-hero-banner {
          height: 300px;
          margin: 40px 20px;
          border-radius: 24px;
          background-size: cover;
          background-position: center;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background-attachment: fixed;
        }

        .banner-overlay {
          position: absolute;
          inset: 0;
          background: rgba(10, 31, 20, 0.6);
          z-index: 1;
        }

        .banner-title {
          position: relative;
          z-index: 2;
          color: white;
          font-size: 36px;
          font-weight: 900;
          text-shadow: 0 2px 10px rgba(0,0,0,0.5);
        }

        .section-header {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 0 20px;
          margin: 40px auto 20px;
          max-width: 1000px;
        }

        .section-header h2 { font-size: 28px; font-weight: 800; }

        .schemes-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
          padding: 0 20px;
          max-width: 1000px;
          margin: 0 auto;
        }

        .scheme-card {
          padding: 30px;
          border-radius: 24px;
          position: relative;
          color: #1a2e24;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .scheme-badge {
          position: absolute;
          top: 15px;
          right: 15px;
          font-size: 11px;
          font-weight: 900;
          background: rgba(0,0,0,0.1);
          padding: 4px 10px;
          border-radius: 50px;
        }

        .scheme-card h3 { font-size: 22px; font-weight: 900; margin-bottom: 10px; }
        .scheme-card p { font-size: 16px; font-weight: 500; opacity: 0.8; margin-bottom: 20px; }

        .apply-btn {
          width: 100%;
          height: 50px;
          background: rgba(0,0,0,0.8);
          color: white;
          border-radius: 12px;
          font-weight: 800;
        }

        .job-controls {
          padding: 0 20px;
          max-width: 1000px;
          margin: 0 auto 30px;
        }

        .location-box {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
        }

        .location-box input {
          flex: 1;
          height: 60px;
          border-radius: 12px;
          padding: 0 20px;
          font-size: 18px;
          border: 2px solid #ddd;
        }

        .loc-btn {
          padding: 0 20px;
          background: #333;
          color: white;
          border-radius: 12px;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .job-filters {
          display: flex;
          gap: 10px;
          overflow-x: auto;
          scrollbar-width: none;
        }

        .filter-pill {
          padding: 10px 20px;
          border-radius: 50px;
          background: #eee;
          white-space: nowrap;
          font-weight: 700;
        }

        .filter-pill.active { background: #ea580c; color: white; }

        .jobs-list {
          display: flex;
          flex-direction: column;
          gap: 15px;
          padding: 0 20px;
          max-width: 1000px;
          margin: 0 auto;
        }

        .job-card {
           display: flex;
           justify-content: space-between;
           align-items: center;
           padding: 25px;
           border: 1px solid #eee;
           border-radius: 20px;
           background: white;
        }

        .job-title-row {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 10px;
        }

        .job-title-row h3 { font-size: 20px; font-weight: 800; }
        .job-pay { font-weight: 900; color: #16a34a; font-size: 18px; }

        .job-meta { display: flex; gap: 20px; color: #666; font-weight: 600; }
        .job-meta p { display: flex; align-items: center; gap: 6px; }

        .apply-job-btn {
          height: 50px;
          padding: 0 30px;
          background: #ea580c;
          color: white;
          border-radius: 12px;
          font-weight: 900;
        }

        .events-grid {
           display: flex;
           flex-direction: column;
           gap: 20px;
           padding: 0 20px;
           max-width: 1000px;
           margin: 0 auto;
        }

        .event-card {
          display: flex;
          align-items: center;
          gap: 30px;
          padding: 25px;
          border-radius: 20px;
        }

        .event-date {
          background: #ef4444;
          color: white;
          width: 80px;
          height: 80px;
          border-radius: 15px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          font-weight: 900;
        }

        .event-date .day { font-size: 28px; line-height: 1; }

        .event-info { flex: 1; }
        .event-info h3 { font-size: 22px; font-weight: 800; margin-bottom: 5px; }
        .services { font-weight: 600; color: #666; font-size: 15px; margin-top: 5px; }

        .attend-btn {
          height: 60px;
          padding: 0 25px;
          background: #ef4444;
          color: white;
          font-weight: 900;
          border-radius: 12px;
        }

        .emergency-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
          padding: 0 20px;
          max-width: 1000px;
          margin: 0 auto;
        }

        .emergency-card h3 { font-size: 22px; font-weight: 900; margin-bottom: 10px; }
        .call-box {
           display: block;
           height: 70px;
           background: #dc2626;
           color: white;
           display: flex;
           align-items: center;
           justify-content: center;
           font-size: 32px;
           font-weight: 900;
           border-radius: 15px;
           text-decoration: none;
           margin-top: 20px;
        }

        .skill-grid {
           display: grid;
           grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
           gap: 20px;
           padding: 0 20px;
           max-width: 1000px;
           margin: 0 auto;
        }

        .skill-card {
           padding: 30px;
           border-radius: 20px;
           border: 1px solid #eee;
        }

        .sdg-note { font-size: 11px; font-weight: 900; color: #ea580c; margin-bottom: 10px; }
        .skill-card h3 { font-size: 24px; font-weight: 900; margin-bottom: 15px; }

        .enroll-btn {
           width: 100%;
           height: 55px;
           background: #333;
           color: white;
           border-radius: 12px;
           font-weight: 800;
           margin-top: 20px;
        }

        .stories-grid {
           display: grid;
           grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
           gap: 25px;
           padding: 0 20px;
           max-width: 1000px;
           margin: 0 auto;
        }

        .story-card {
           padding: 30px;
           border-radius: 24px;
           background: #f8fafc;
        }

        .story-header { display: flex; gap: 15px; align-items: center; margin-bottom: 20px; }
        .avatar {
          width: 50px;
          height: 50px;
          background: #f97316;
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 900;
        }

        .story-header h4 { font-size: 18px; font-weight: 800; }
        .story-header p { font-size: 14px; color: #666; }

        @media (max-width: 768px) {
          .poverty-banner h1 { font-size: 32px; }
          .cat-card { height: 150px; }
          .huge-emoji { font-size: 44px; }
          .job-card { flex-direction: column; gap: 20px; align-items: stretch; }
          .event-card { flex-direction: column; text-align: center; }
          .event-date { margin: 0 auto; }
        }
      `}</style>
    </div>
  );
};

export default PovertySupport;
