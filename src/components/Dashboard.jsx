import React, { useState, useEffect } from 'react';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  BarElement, 
  ArcElement, 
  Title, 
  Tooltip, 
  Legend, 
  Filler 
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { useTranslation } from 'react-i18next';
import { TrendingUp, Users, ShoppingBag, AlertCircle } from 'lucide-react';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const CountUp = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const currentCount = Math.min(Math.floor((progress / duration) * end), end);
      
      setCount(currentCount);

      if (progress < duration) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <span>{count.toLocaleString()}</span>;
};

const Dashboard = ({ user }) => {
  const { t } = useTranslation();
  const [lastUpdated, setLastUpdated] = useState(new Date().toLocaleString());
  const [stats, setStats] = useState({
    meals: 0,
    crises: 0,
    weight: 0,
    people: 0,
    crisisBreakdown: [0, 0, 0, 0], // Food, Water, Energy, Shelter
    cityData: {
      labels: ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai'],
      counts: [0, 0, 0, 0, 0]
    },
    weeklyReports: [0, 0, 0, 0, 0, 0, 0],
    monthlyWaste: [0, 0, 0, 0]
  });
  const [myStats, setMyStats] = useState({ myCrises: 0, myMeals: 0 });

  const fetchData = async () => {
    try {
      // 1. Community Stats
      const commRes = await fetch('http://localhost:5000/api/dashboard/community');
      const commData = await commRes.json();
      
      const breakdown = [0, 0, 0, 0];
      const categories = ['Food', 'Water', 'Energy', 'Shelter'];
      commData.breakdown.forEach(b => {
        const idx = categories.indexOf(b.type);
        if (idx !== -1) breakdown[idx] = b.count;
      });

      const cityCounts = [0, 0, 0, 0, 0];
      const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai'];
      commData.cities.forEach(c => {
        const idx = cities.indexOf(c.city);
        if (idx !== -1) cityCounts[idx] = c.total;
      });

      setStats(prev => ({
        ...prev,
        meals: commData.meals,
        crises: commData.crises,
        weight: Math.floor(commData.meals * 0.5),
        people: commData.meals * 3,
        crisisBreakdown: breakdown,
        cityData: { ...prev.cityData, counts: cityCounts }
      }));

      // 2. Personal Stats
      if (user?.device_id) {
        const userRes = await fetch(`http://localhost:5000/api/user/impact/${user.device_id}`);
        const userData = await userRes.json();
        setMyStats(userData);
      }

      setLastUpdated(new Date().toLocaleString());
    } catch (err) {
      console.error("Dashboard Fetch Failed:", err);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 15000); // Poll every 15s
    return () => clearInterval(interval);
  }, [user]);

  // Chart Data
  const hungerReportsData = {
    labels: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    datasets: [{
      label: t('dashboard.charts.hungerReports'),
      data: stats.weeklyReports,
      borderColor: '#22c55e',
      backgroundColor: 'rgba(34, 197, 94, 0.2)',
      fill: true,
      tension: 0.4
    }]
  };

  const crisisBreakdownData = {
    labels: ['Food', 'Water', 'Energy', 'Shelter'],
    datasets: [{
      data: stats.crisisBreakdown,
      backgroundColor: ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444'],
      hoverOffset: 4
    }]
  };

  const topCitiesData = {
    labels: stats.cityData.labels,
    datasets: [{
      label: 'Food Donations (Monthly)',
      data: stats.cityData.counts,
      backgroundColor: '#22c55e',
      borderRadius: 8
    }]
  };

  const wasteReducedData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [{
      label: t('dashboard.charts.wasteReduced'),
      data: stats.monthlyWaste || [0,0,0,0],
      borderColor: '#15803d',
      backgroundColor: 'rgba(21, 128, 61, 0.4)',
      fill: true,
      tension: 0.3
    }]
  };

  const sdgs = [
    { id: '01', name: 'No Poverty', progress: 65, color: '#e5243b', stat: '8.2% Reduction' },
    { id: '02', name: 'Zero Hunger', progress: 82, color: '#dda63a', stat: '12.4k Meals' },
    { id: '03', name: 'Good Health', progress: 45, color: '#4c9f38', stat: '5k Consults' },
    { id: '06', name: 'Clean Water', progress: 70, color: '#26bde2', stat: '20k Liters' },
    { id: '07', name: 'Affordable Energy', progress: 55, color: '#fcc30b', stat: '1.2MW Saved' },
    { id: '11', name: 'Sustainable Cities', progress: 60, color: '#fd9d24', stat: '15 Active hubs' },
    { id: '12', name: 'Responsible Consumption', progress: 88, color: '#bf8b2e', stat: '8.9 Tons saved' },
    { id: '13', name: 'Climate Action', progress: 40, color: '#3f7e44', stat: '4.2t CO2 offset' }
  ];

  const heatmapData = [
    [2, 5, 3, 4, 2],
    [4, 2, 5, 2, 4],
    [5, 4, 3, 5, 2],
    [2, 3, 2, 4, 5],
    [3, 5, 4, 2, 3]
  ];

  const regions = [
    t('dashboard.heatmap.northIndia'),
    t('dashboard.heatmap.southIndia'),
    t('dashboard.heatmap.eastAfrica'),
    t('dashboard.heatmap.westAfrica'),
    t('dashboard.heatmap.southeastAsia')
  ];

  const getHeatmapColor = (intensity) => {
    const colors = ['#fef3c7', '#fde68a', '#fbbf24', '#f59e0b', '#ef4444', '#b91c1c'];
    return colors[Math.min(intensity, 5)];
  };

  return (
    <div className="dashboard-page">
      <div className="container">
        <header className="dashboard-header">
          <h1>{t('dashboard.impactTitle')}</h1>
          <p className="timestamp">{t('dashboard.lastUpdated')}: {lastUpdated}</p>
        </header>

        <div className="user-personalized-impact">
          <div className="user-profile">
            <div className="user-avatar">👤</div>
            <div className="user-meta">
              <h3>{user?.display_name || 'Community Member'}</h3>
              <p>HungerSense Hero Portfolio</p>
            </div>
          </div>
          <div className="user-stats-bar">
            <div className="u-stat">
              <span className="u-val">{myStats.myMeals}</span>
              <span className="u-lbl">Meals Shared</span>
            </div>
            <div className="u-stat">
              <span className="u-val">{myStats.myCrises}</span>
              <span className="u-lbl">Crises Reported</span>
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-icon"><ShoppingBag size={32} /></div>
            <div className="kpi-info">
              <label>{t('dashboard.mealsConnected')}</label>
              <h3><CountUp end={stats.meals} />+</h3>
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-icon"><AlertCircle size={32} /></div>
            <div className="kpi-info">
              <label>{t('dashboard.crisesReported')}</label>
              <h3><CountUp end={stats.crises} /></h3>
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-icon"><TrendingUp size={32} /></div>
            <div className="kpi-info">
              <label>{t('dashboard.kilogramsSaved')}</label>
              <h3><CountUp end={stats.weight} /> kg</h3>
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-icon"><Users size={32} /></div>
            <div className="kpi-info">
              <label>{t('dashboard.peopleHelped')}</label>
              <h3><CountUp end={stats.people} />+</h3>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="charts-grid">
          <div className="chart-container">
            <h3>{t('dashboard.charts.hungerReports')}</h3>
            <Line data={hungerReportsData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
          <div className="chart-container">
            <h3>{t('dashboard.charts.crisisBreakdown')}</h3>
            <Doughnut data={crisisBreakdownData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
          <div className="chart-container">
            <h3>{t('dashboard.charts.topCities')}</h3>
            <Bar data={topCitiesData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
          <div className="chart-container">
            <h3>{t('dashboard.charts.wasteReduced')}</h3>
            <Line data={wasteReducedData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

        {/* SDG Tracker */}
        <section className="sdg-tracker-section">
          <h2>{t('dashboard.sdgTracker')}</h2>
          <div className="sdg-list">
            {sdgs.map(sdg => (
              <div key={sdg.id} className="sdg-row">
                <div className="sdg-meta">
                  <span className="sdg-dot" style={{ backgroundColor: sdg.color }}></span>
                  <span className="sdg-name">SDG {sdg.id}: {sdg.name}</span>
                </div>
                <div className="sdg-progress-wrapper">
                  <div className="progress-bar-bg">
                    <div 
                      className="progress-bar-fill slide-in-left" 
                      style={{ width: `${sdg.progress}%`, backgroundColor: sdg.color }}
                    ></div>
                  </div>
                  <span className="progress-val">{sdg.progress}%</span>
                </div>
                <div className="sdg-stat">{sdg.stat}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Heatmap */}
        <section className="heatmap-section">
          <h2>{t('dashboard.heatmap.title')}</h2>
          <div className="heatmap-container">
            <div className="heatmap-grid-labels-top">
              <div></div>
              {regions.map(r => <div key={r} className="label">{r}</div>)}
            </div>
            <div className="heatmap-main">
              <div className="heatmap-grid-labels-left">
                {regions.map(r => <div key={r} className="label">{r}</div>)}
              </div>
              <div className="heatmap-grid">
                {heatmapData.map((row, i) => (
                  row.map((val, j) => (
                    <div 
                      key={`${i}-${j}`} 
                      className="heatmap-cell" 
                      style={{ backgroundColor: getHeatmapColor(val) }}
                      title={`Intensity: ${val}`}
                    ></div>
                  ))
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      <style jsx>{`
        .dashboard-page {
          background-color: #f8fafc;
          padding: 80px 0;
          min-height: 100vh;
        }

        .dashboard-header {
          margin-bottom: 40px;
          text-align: center;
        }
        .dashboard-header h1 {
          font-size: 42px;
          color: #1a4a2e;
          font-weight: 900;
          margin-bottom: 10px;
        }
        .timestamp {
          color: #64748b;
          font-weight: 600;
          font-size: 16px;
        }

        .kpi-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          margin-bottom: 40px;
        }

        .kpi-card {
          background: #1a4a2e;
          color: white;
          padding: 30px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          gap: 20px;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        }
        .kpi-icon {
          background: rgba(255, 255, 255, 0.1);
          padding: 15px;
          border-radius: 15px;
        }
        .kpi-info label {
          font-size: 14px;
          opacity: 0.8;
          font-weight: 700;
          text-transform: uppercase;
        }
        .kpi-info h3 {
          font-size: 28px;
          font-weight: 900;
          margin-top: 5px;
        }

        .charts-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 30px;
          margin-bottom: 60px;
        }
        .chart-container {
          background: white;
          padding: 30px;
          border-radius: 20px;
          height: 400px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
          border: 1px solid #e2e8f0;
        }
        .chart-container h3 {
          font-size: 20px;
          color: #1e293b;
          margin-bottom: 25px;
          font-weight: 800;
        }

        .sdg-tracker-section {
          background: white;
          padding: 40px;
          border-radius: 24px;
          margin-bottom: 60px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
          border: 1px solid #e2e8f0;
        }
        .sdg-tracker-section h2 {
          font-size: 28px;
          color: #1a4a2e;
          margin-bottom: 30px;
          font-weight: 900;
        }
        .sdg-row {
          display: grid;
          grid-template-columns: 2fr 3fr 1fr;
          align-items: center;
          padding: 15px 0;
          border-bottom: 1px solid #f1f5f9;
        }
        .sdg-row:last-child { border: none; }
        .sdg-meta {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .sdg-dot {
          width: 14px;
          height: 14px;
          border-radius: 50%;
        }
        .sdg-name { font-weight: 700; font-size: 16px; color: #334155; }
        
        .sdg-progress-wrapper {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        .progress-bar-bg {
          flex: 1;
          height: 12px;
          background: #f1f5f9;
          border-radius: 10px;
          overflow: hidden;
        }
        .progress-bar-fill {
          height: 100%;
          border-radius: 10px;
          transition: width 1s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .progress-val { font-weight: 800; color: #1e293b; font-size: 14px; min-width: 40px; }
        .sdg-stat { font-weight: 800; color: #22c55e; text-align: right; }

        .heatmap-section {
          background: white;
          padding: 40px;
          border-radius: 24px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
          border: 1px solid #e2e8f0;
        }
        .heatmap-section h2 {
          font-size: 28px;
          color: #1a4a2e;
          margin-bottom: 30px;
          font-weight: 900;
        }

        .heatmap-container {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        .heatmap-grid-labels-top {
          display: grid;
          grid-template-columns: 120px repeat(5, 1fr);
          text-align: center;
          font-size: 12px;
          font-weight: 800;
          color: #64748b;
          margin-bottom: 5px;
        }
        .heatmap-main {
          display: flex;
          gap: 5px;
        }
        .heatmap-grid-labels-left {
          width: 120px;
          display: flex;
          flex-direction: column;
          justify-content: space-around;
          text-align: right;
          padding-right: 15px;
          font-size: 12px;
          font-weight: 800;
          color: #64748b;
        }
        .heatmap-grid {
          flex: 1;
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          grid-template-rows: repeat(5, 1fr);
          gap: 8px;
          aspect-ratio: 1;
          max-width: 600px;
        }
        .heatmap-cell {
          border-radius: 8px;
          transition: transform 0.2s;
          cursor: help;
        }
        .heatmap-cell:hover { transform: scale(1.05); box-shadow: 0 0 10px rgba(0,0,0,0.1); }

        @keyframes slideInLeft {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        .slide-in-left {
          animation: slideInLeft 1s ease-out;
        }

        @media (max-width: 1024px) {
          .kpi-grid { grid-template-columns: repeat(2, 1fr); }
          .charts-grid { grid-template-columns: 1fr; }
          .sdg-row { grid-template-columns: 1fr 1fr; gap: 10px; }
          .sdg-stat { grid-column: span 2; text-align: left; }
        }

        @media (max-width: 640px) {
          .kpi-grid { grid-template-columns: 1fr; }
          .heatmap-grid-labels-top { grid-template-columns: 80px repeat(5, 1fr); font-size: 10px; }
          .heatmap-grid-labels-left { width: 80px; font-size: 10px; }
          .sdg-meta { flex-direction: column; align-items: flex-start; }
        }

        .user-personalized-impact {
          background: linear-gradient(135deg, #064e3b 0%, #065f46 100%);
          border-radius: 20px;
          padding: 25px;
          margin-bottom: 30px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          box-shadow: 0 10px 25px rgba(5, 74, 58, 0.3);
          border: 1px solid rgba(255,255,255,0.1);
          color: white;
        }
        .user-profile {
          display: flex;
          align-items: center;
          gap: 15px;
        }
        .user-avatar {
          width: 50px;
          height: 50px;
          background: rgba(255,255,255,0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
        }
        .user-meta h3 { margin: 0; font-size: 1.2rem; line-height: 1.2; }
        .user-meta p { margin: 0; color: #a7f3d0; font-size: 0.9rem; }
        
        .user-stats-bar {
          display: flex;
          gap: 30px;
        }
        .u-stat {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .u-val {
          font-size: 1.8rem;
          font-weight: 800;
          color: #10b981;
          line-height: 1;
        }
        .u-lbl {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: #f0fdf4;
          opacity: 0.8;
          margin-top: 5px;
        }
        
        @media (max-width: 768px) {
          .user-personalized-impact {
            flex-direction: column;
            text-align: center;
          }
          .user-profile {
            flex-direction: column;
          }
          .user-stats-bar {
            width: 100%;
            justify-content: space-around;
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
