import React from 'react';
import { AlertCircle, Clock } from 'lucide-react';

const CrisisWidget = () => {
  const topCrises = [
    {
      id: 1,
      title: "Rajasthan Food Shortage",
      location: "India",
      severity: "Critical",
      time: "2h ago"
    },
    {
      id: 2,
      title: "Sudan Refugee Alert",
      location: "Africa",
      severity: "Critical",
      time: "3h ago"
    },
    {
      id: 3,
      title: "Bangladesh Flash floods",
      location: "Asia",
      severity: "High",
      time: "5h ago"
    }
  ];

  return (
    <div className="crisis-widget">
      <div className="widget-header">
        <AlertCircle size={20} color="#ef4444" />
        <h3>Critical Alerts</h3>
      </div>
      <div className="widget-list">
        {topCrises.map(crisis => (
          <div key={crisis.id} className="widget-item">
            <div className="widget-item-main">
              <span className="widget-item-title">{crisis.title}</span>
              <span className={`widget-severity ${crisis.severity.toLowerCase()}`}>
                {crisis.severity}
              </span>
            </div>
            <div className="widget-item-meta">
              <span>{crisis.location}</span>
              <span className="widget-time"><Clock size={12} /> {crisis.time}</span>
            </div>
          </div>
        ))}
      </div>
      <button className="view-all-widget-btn">View Live Feed</button>

      <style jsx>{`
        .crisis-widget {
          background: white;
          border-radius: 16px;
          padding: 20px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.08);
          border: 1px solid #e2e8f0;
          width: 100%;
        }
        .widget-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 20px;
          border-bottom: 1px solid #f1f5f9;
          padding-bottom: 10px;
        }
        .widget-header h3 {
          font-size: 18px;
          font-weight: 800;
          color: #1e293b;
        }
        .widget-list {
          display: flex;
          flex-direction: column;
          gap: 15px;
          margin-bottom: 20px;
        }
        .widget-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .widget-item-main {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .widget-item-title {
          font-size: 15px;
          font-weight: 700;
          color: #334155;
        }
        .widget-severity {
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
          padding: 2px 8px;
          border-radius: 4px;
          color: white;
        }
        .widget-severity.critical { background: #ef4444; }
        .widget-severity.high { background: #f97316; }

        .widget-item-meta {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          color: #64748b;
          font-weight: 600;
        }
        .widget-time {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .view-all-widget-btn {
          width: 100%;
          min-height: 44px;
          background: #f8fafc;
          color: #475569;
          border: 1px solid #e2e8f0;
          font-weight: 800;
          font-size: 14px;
        }
        .view-all-widget-btn:hover {
          background: #f1f5f9;
        }
      `}</style>
    </div>
  );
};

export default CrisisWidget;
