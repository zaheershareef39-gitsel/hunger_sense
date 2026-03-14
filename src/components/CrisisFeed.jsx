import React, { useState, useEffect } from 'react';
import { Globe, AlertCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const CrisisFeed = () => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState('All');
  const [crisisCards, setCrisisCards] = useState([]);

  const tickerAlerts = [
    "🚨 CRITICAL: Severe food shortage reported in Rajasthan, India",
    "💧 WATER: Floods affecting crops in Bangladesh",
    "⚡ ENERGY: LPG gas shortage reported in Mumbai",
    "🍽️ UPDATE: Free meal distribution active in Cape Town - Community Support",
    "🌾 WARNING: Persistent drought affecting maize yields in Kenya",
    "🏚️ CROP FAILURE: Heavy unseasonal rains damage harvests in Odisha, India"
  ];

  const filters = ["All", "India", "Africa", "Asia", "Food", "Water", "Energy", "Conflict"];

  const filteredCards = crisisCards.filter(card => 
    filter === 'All' || (card.tags && card.tags.includes(filter))
  );

  const fetchCrises = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/crises');
      const data = await res.json();
      setCrisisCards(data.map((c, index) => {
        const locationStr = c.location || "";
        const tags = [];
        
        // Create varying times for demo
        const reportDate = c.created_at ? new Date(c.created_at) : new Date();
        const jitteredTime = new Date(reportDate.getTime() - (index * 52 * 60000)); // Subtract ~52 mins per index
        
        return {
          id: c.id,
          title: c.type,
          region: locationStr || "Global Alert",
          severity: c.urgency >= 5 ? "Critical" : (c.urgency >= 3 ? "High" : "Moderate"),
          description: c.description || `Recent report from ${c.display_name}. Impacting local food/water security.`,
          time: jitteredTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          tags: [] // Tags updated dynamically if needed, keeping it simple for now
        };
      }));
    } catch (err) {
      console.error("Feed Fetch Failed:", err);
    }
  };

  useEffect(() => {
    fetchCrises();
    const interval = setInterval(fetchCrises, 30000);
    return () => clearInterval(interval);
  }, []);

  const getSeverityColor = (sev) => {
    if (sev === 'Critical') return '#ef4444';
    if (sev === 'High') return '#f97316';
    return '#facc15';
  };

  const sdgImpacts = [
    { id: '06', name: 'SDG 06: Clean Water', progress: 60, color: '#26bde2' },
    { id: '07', name: 'SDG 07: Clean Energy', progress: 45, color: '#fcc30b' },
  ];

  return (
    <div className="crisis-feed-page">
      {/* Scrolling Ticker */}
      <div className="news-ticker-container">
        <div className="ticker-wrapper">
          <div className="ticker-content">
            {tickerAlerts.concat(tickerAlerts).map((alert, i) => (
              <span key={i} className="ticker-item">{alert}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="container feed-container">
        {/* Filter Bar */}
        <div className="filter-pills-row">
          {filters.map(f => (
            <button 
              key={f}
              className={`filter-pill ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="feed-layout">
          {/* Cards Grid */}
          <main className="cards-grid">
            {filteredCards.map(card => (
              <div key={card.id} className="crisis-card fade-in">
                <div className="card-top">
                  <h3 className="card-title">{card.title}</h3>
                  <span 
                    className="severity-badge-pill" 
                    style={{ backgroundColor: getSeverityColor(card.severity) }}
                  >
                    {card.severity}
                  </span>
                </div>
                <div className="card-region">
                  <Globe size={16} /> {card.region}
                </div>
                <p className="card-desc">{card.description}</p>
                <div className="card-footer-info">
                  <span className="card-time">{t('crisisFeed.reported')}: {card.time}</span>
                </div>
              </div>
            ))}
          </main>

          {/* Sidebar */}
          <aside className="impact-sidebar">
            <h3 className="sidebar-title">{t('crisisFeed.title')}</h3>
            <div className="sdg-progress-list">
              {sdgImpacts.map(sdg => (
                <div key={sdg.id} className="sdg-progress-item">
                  <div className="sdg-prog-header">
                    <span>{sdg.name}</span>
                    <span>{sdg.progress}%</span>
                  </div>
                  <div className="sdg-prog-bar-bg">
                    <div 
                      className="sdg-prog-bar-fill" 
                      style={{ width: `${sdg.progress}%`, backgroundColor: sdg.color }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="global-stats-box">
              <p>{t('crisisFeed.activeSituations')}: <strong>142</strong></p>
              <p>{t('crisisFeed.peopleAffected')}: <strong>14.5M</strong></p>
            </div>
          </aside>
        </div>
      </div>

      <style jsx>{`
        .crisis-feed-page {
          background-color: #f1f5f9;
          min-height: 100vh;
          padding-bottom: 60px;
          color: #1e293b;
        }

        /* Ticker CSS */
        .news-ticker-container {
          background-color: #ef4444;
          color: white;
          padding: 12px 0;
          overflow: hidden;
          position: sticky;
          top: 0;
          z-index: 1000;
        }
        .ticker-wrapper {
          width: 100%;
          overflow: hidden;
        }
        .ticker-content {
          display: flex;
          white-space: nowrap;
          animation: tickerSlide 30s linear infinite;
        }
        .ticker-content:hover {
          animation-play-state: paused;
        }
        .ticker-item {
          font-weight: 700;
          font-size: 16px;
          margin-right: 50px;
        }
        @keyframes tickerSlide {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .feed-container {
          padding-top: 30px;
        }

        .filter-pills-row {
          display: flex;
          gap: 12px;
          overflow-x: auto;
          padding-bottom: 20px;
          margin-bottom: 20px;
        }
        .filter-pill {
          min-height: 48px;
          padding: 0 24px;
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 50px;
          color: #475569;
          font-weight: 700;
          white-space: nowrap;
        }
        .filter-pill.active {
          background: #22c55e;
          color: white;
          border-color: #22c55e;
        }

        .feed-layout {
          display: flex;
          gap: 30px;
        }

        .cards-grid {
          flex: 1;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }

        .crisis-card {
          background: white;
          padding: 24px;
          border-radius: 16px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          border: 1px solid #e2e8f0;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: start;
          gap: 10px;
        }
        .card-title {
          font-size: 20px;
          font-weight: 800;
          color: #ef4444 !important;
        }
        .severity-badge-pill {
          color: white;
          padding: 4px 12px;
          border-radius: 50px;
          font-size: 12px;
          font-weight: 800;
        }

        .card-region {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 14px;
          color: #ef4444 !important;
          opacity: 0.8;
          font-weight: 600;
        }


        .card-desc {
          font-size: 15px;
          color: #ef4444 !important;
          opacity: 0.9;
          line-height: 1.5;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .card-footer-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: auto;
          padding-top: 10px;
        }
        .card-time {
          font-size: 13px;
          color: #94a3b8;
          font-weight: 600;
        }

        /* Sidebar CSS */
        .impact-sidebar {
          width: 320px;
          background: white;
          border-radius: 20px;
          padding: 24px;
          height: fit-content;
          position: sticky;
          top: 100px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          border: 1px solid #e2e8f0;
        }
        .sidebar-title {
          font-size: 20px;
          color: #1e293b;
          margin-bottom: 24px;
          font-weight: 800;
        }
        .sdg-progress-item {
          margin-bottom: 20px;
        }
        .sdg-prog-header {
          display: flex;
          justify-content: space-between;
          font-size: 14px;
          font-weight: 700;
          color: #475569;
          margin-bottom: 8px;
        }
        .sdg-prog-bar-bg {
          height: 10px;
          background: #f1f5f9;
          border-radius: 10px;
          overflow: hidden;
        }
        .sdg-prog-bar-fill {
          height: 100%;
          border-radius: 10px;
          transition: width 1s ease-out;
        }

        .global-stats-box {
          margin-top: 30px;
          padding: 15px;
          background: #fdf2f2;
          border-radius: 12px;
          border: 1px solid #fee2e2;
        }
        .global-stats-box p {
          font-size: 14px;
          color: #b91c1c;
          margin-bottom: 5px;
        }

        @media (max-width: 1024px) {
          .feed-layout { flex-direction: column; }
          .impact-sidebar { width: 100%; position: static; }
        }

        @media (max-width: 768px) {
          .cards-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default CrisisFeed;
