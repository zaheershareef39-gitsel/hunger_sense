import React, { useState, useEffect } from 'react';
import { Camera, MapPin, CheckCircle, AlertCircle, X, ArrowLeft, ArrowRight, Upload } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const ReportCrisis = ({ user }) => {
  const { t } = useTranslation();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    type: '',
    severity: 3,
    location: '',
    photo: null,
    phone: '',
    anonymous: false
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [recentReports, setRecentReports] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const crisisTypes = [
    { id: 'food', label: 'No Food', emoji: '🍽️', sdg: 'SDG 02', color: '#f59e0b' },
    { id: 'water', label: 'No Water', emoji: '💧', sdg: 'SDG 06', color: '#3b82f6' },
    { id: 'fuel', label: 'No Fuel', emoji: '⚡', sdg: 'SDG 07', color: '#fbbf24' },
    { id: 'shelter', label: 'Shelter', emoji: '🏠', sdg: 'SDG 11', color: '#10b981' },
    { id: 'medical', label: 'Medical', emoji: '🤒', sdg: 'SDG 03', color: '#ef4444' }
  ];

  const fetchRecent = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/crises');
      const data = await res.json();
      setRecentReports(data.map(r => ({
        ...r,
        time: r.created_at ? new Date(r.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Live'
      })));
    } catch (err) {
      console.error("Fetch reports failed:", err);
    }
  };

  useEffect(() => {
    fetchRecent();
    const interval = setInterval(fetchRecent, 30000);
    return () => clearInterval(interval);
  }, []);

  const getSeverityLabel = (val) => {
    const labels = ["", "Minor", "Moderate", "Serious", "Critical", "Emergency"];
    return labels[val];
  };

  const getSliderColor = (val) => {
    const colors = ["", "#10b981", "#fbbf24", "#f59e0b", "#ef4444", "#b91c1c"];
    return colors[val];
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, photo: URL.createObjectURL(file) });
    }
  };

  const handleUseLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setFormData({ ...formData, location: `Auto Detected: ${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)}` });
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const selectedType = crisisTypes.find(t => t.id === formData.type);
      const reportData = {
        device_id: user?.device_id || 'unknown',
        type: selectedType ? selectedType.label : "General Crisis",
        urgency: formData.severity,
        location: formData.location || "Unknown Location",
        coordinates: formData.location.includes('Auto') ? formData.location : null,
        display_name: user?.display_name || 'Community Member',
        is_anonymous: formData.anonymous
      };

      await fetch('http://localhost:5000/api/crises', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reportData)
      });

      setIsSubmitted(true);
      fetchRecent();
    } catch (error) {
      console.error("Error submitting report:", error);
      alert("Failed to send report. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="form-step fade-in">
            <h2>{t('reportCrisis.whatHappening')}</h2>
            <div className="type-grid">
              {crisisTypes.map(t => (
                <button 
                  key={t.id}
                  className={`type-btn ${formData.type === t.id ? 'active' : ''}`}
                  onClick={() => setFormData({ ...formData, type: t.id })}
                  style={formData.type === 'water' && t.id === 'water' ? { 
                    backgroundImage: "url('/assets/water-droplet.png')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    position: 'relative'
                  } : {}}
                >
                  {formData.type === 'water' && t.id === 'water' && <div className="btn-overlay"></div>}
                  <span className="emoji" style={{ zIndex: 2 }}>{t.emoji}</span>
                  <span className="label-text" style={{ zIndex: 2 }}>{t.label}</span>
                  <span className="sdg-badge" style={{ backgroundColor: t.color, zIndex: 2 }}>{t.sdg}</span>
                </button>
              ))}
            </div>
          </div>
        );
      case 2:
        return (
          <div className="form-step fade-in">
            <h2>{t('reportCrisis.howSerious')}</h2>
            <div className="slider-container">
              <input 
                type="range" 
                min="1" max="5" 
                value={formData.severity} 
                onChange={(e) => setFormData({ ...formData, severity: parseInt(e.target.value) })}
                className="severity-slider"
                style={{ background: `linear-gradient(90deg, #10b981 0%, #fbbf24 50%, #ef4444 100%)` }}
              />
              <div className="severity-val" style={{ color: getSliderColor(formData.severity) }}>
                {getSeverityLabel(formData.severity)}
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="form-step fade-in">
            <h2>{t('reportCrisis.whereAreYou')}</h2>
            <button className="loc-btn-large" onClick={handleUseLocation}>
              <MapPin size={32} /> Use My Location
            </button>
            <div className="input-field">
              <label>Or type area/landmark</label>
              <input 
                type="text" 
                value={formData.location} 
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="Village, Basti, or Area Name"
              />
            </div>
          </div>
        );
      case 4:
        return (
          <div className="form-step fade-in">
            <h2>{t('reportCrisis.addPhoto')}</h2>
            <div className="photo-upload-container">
              {!formData.photo ? (
                <label className="camera-btn">
                  <Camera size={64} />
                  <span>ADD PHOTO</span>
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} hidden />
                </label>
              ) : (
                <div className="photo-preview">
                  <img src={formData.photo} alt="Preview" />
                  <button className="remove-photo" onClick={() => setFormData({ ...formData, photo: null })}><X /></button>
                </div>
              )}
            </div>
          </div>
        );
      case 5:
        return (
          <div className="form-step fade-in">
            <h2>{t('reportCrisis.contactDetails')}</h2>
            <div className="anon-check">
              <input 
                type="checkbox" 
                id="anon" 
                checked={formData.anonymous} 
                onChange={() => setFormData({ ...formData, anonymous: !formData.anonymous })}
              />
              <label htmlFor="anon">{t('reportCrisis.stayAnonymous')}</label>
            </div>
            {!formData.anonymous && (
              <div className="input-field">
                <label>Mobile Number</label>
                <input 
                  type="tel" 
                  value={formData.phone} 
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="Enter 10-digit number"
                />
              </div>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="report-crisis-page">
      <header className="report-header">
        <h1>{t('reportCrisis.title')}</h1>
        <p>{t('reportCrisis.subtitle')}</p>
      </header>

      <div className="container form-container">
        {isSubmitted ? (
          <div className="success-overlay fade-in">
            <div className="success-content">
              <CheckCircle size={80} color="#22c55e" />
              <h2>{t('reportCrisis.success')}</h2>
              <button className="home-btn" onClick={() => window.location.reload()}>OK</button>
            </div>
          </div>
        ) : (
          <>
            <div className="progress-dots">
              {[1, 2, 3, 4, 5].map(d => (
                <div key={d} className={`dot ${step >= d ? 'active' : ''}`}></div>
              ))}
            </div>

            <div className="form-content">
              {renderStep()}
            </div>

            <div className="form-nav">
              {step > 1 && (
                <button className="nav-btn prev" onClick={() => setStep(step - 1)}>
                  <ArrowLeft size={24} /> BACK
                </button>
              )}
              {step < 5 ? (
                <button className="nav-btn next" onClick={() => setStep(step + 1)} disabled={step === 1 && !formData.type}>
                  NEXT <ArrowRight size={24} />
                </button>
              ) : (
                <button className="submit-btn" onClick={handleSubmit} disabled={isSubmitting}>
                  {isSubmitting ? "SENDING..." : "SEND REPORT"}
                </button>
              )}
            </div>
          </>
        )}

        <hr className="divider" />

        {/* Recent Reports List */}
        <section className="recent-reports-section">
          <h2>{t('reportCrisis.recentReports')}</h2>
          <div className="reports-list">
            {recentReports.map(r => (
              <div key={r.id} className="report-card">
                <div className="report-header-mini">
                  <strong className="report-location">
                    {r.location}
                  </strong>
                  <span className="severity-badge" style={{ backgroundColor: r.color }}>{r.level}</span>
                </div>
                <div className="report-body-mini">
                  <span>{r.type}</span> • <span className="report-time">{r.time}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <style jsx>{`
        .report-crisis-page {
          background-color: #f8fafc;
          min-height: 100vh;
          padding-bottom: 50px;
          color: #1e293b;
        }
        .report-header {
          background-color: #ef4444;
          color: white;
          padding: 40px 20px;
          text-align: center;
        }
        .report-header h1 { font-size: 32px; font-weight: 800; margin-bottom: 8px; }
        .report-header p { font-size: 18px; opacity: 0.9; }

        .form-container {
          max-width: 600px;
          margin-top: -30px;
          background: white;
          border-radius: 24px;
          padding: 40px 30px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        }

        .progress-dots {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin-bottom: 40px;
        }
        .dot {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #e2e8f0;
          transition: 0.3s;
        }
        .dot.active { background: #ef4444; transform: scale(1.2); }

        .form-step h2 {
          text-align: center;
          font-size: 28px;
          margin-bottom: 30px;
          color: #1a1a1a;
        }

        .type-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }
        .type-btn {
          height: 150px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: #f1f5f9;
          border: 3px solid transparent;
          border-radius: 16px;
          padding: 15px;
          gap: 10px;
        }
        .type-btn.active { border-color: #22c55e; background: #f0fdf4; }
        .type-btn .emoji { font-size: 48px; }
        .type-btn .label-text { font-weight: 800; color: #1e293b; font-size: 18px; }
        .type-btn.active .label-text { color: inherit; }
        .btn-overlay {
          position: absolute;
          inset: 0;
          background: rgba(10, 31, 20, 0.6);
          border-radius: 12px;
          z-index: 1;
        }
        .type-btn.active[style*="background-image"] {
          color: white;
        }
        .type-btn.active[style*="background-image"] .label-text {
          color: white;
        }
        .sdg-badge {
          font-size: 12px;
          color: white;
          padding: 2px 8px;
          border-radius: 4px;
          font-weight: bold;
        }

        .slider-container {
          padding: 20px 0;
          text-align: center;
        }
        .severity-slider {
          width: 100%;
          height: 15px;
          border-radius: 10px;
          outline: none;
          -webkit-appearance: none;
        }
        .severity-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 32px;
          height: 32px;
          background: white;
          border: 4px solid #1e293b;
          border-radius: 50%;
          cursor: pointer;
        }
        .severity-val {
          font-size: 40px;
          font-weight: 900;
          margin-top: 24px;
          text-transform: uppercase;
        }

        .loc-btn-large {
          width: 100%;
          height: 80px;
          background: var(--bg-dark-green);
          color: white;
          font-weight: 800;
          font-size: 22px;
          gap: 12px;
          margin-bottom: 30px;
        }

        .input-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .input-field label { font-weight: 700; color: #475569; }
        .input-field input {
          width: 100%;
          height: 60px;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          padding: 0 15px;
          font-size: 18px;
        }

        .camera-btn {
          width: 200px;
          height: 200px;
          background: #f1f5f9;
          border: 4px dashed #cbd5e1;
          border-radius: 50%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
          cursor: pointer;
          color: #64748b;
          gap: 10px;
        }
        .photo-preview {
          position: relative;
          width: 100%;
          aspect-ratio: 1;
          border-radius: 16px;
          overflow: hidden;
        }
        .photo-preview img { width: 100%; height: 100%; object-fit: cover; }
        .remove-photo {
          position: absolute;
          top: 10px;
          right: 10px;
          background: rgba(0,0,0,0.6);
          color: white;
          border-radius: 50%;
          width: 40px;
          height: 40px;
          padding: 0;
        }

        .anon-check {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
          font-weight: 700;
          font-size: 18px;
        }
        .anon-check input { width: 24px; height: 24px; }

        .form-nav {
          display: flex;
          gap: 15px;
          margin-top: 40px;
        }
        .nav-btn {
          flex: 1;
          height: 64px;
          background: #e2e8f0;
          color: #1e293b;
          font-weight: 800;
          gap: 8px;
        }
        .nav-btn.next { background: #ef4444; color: white; }
        .submit-btn {
          width: 100%;
          height: 64px;
          background: #ef4444;
          color: white;
          font-weight: 800;
          font-size: 22px;
        }

        .success-overlay {
          text-align: center;
          padding: 40px 0;
        }
        .success-content h2 { font-size: 32px; color: #22c55e; margin: 20px 0 10px; }
        .success-content p { font-size: 20px; color: #475569; margin-bottom: 30px; }
        .home-btn { min-width: 150px; background: #22c55e; color: white; }

        .divider { margin: 50px 0; border: none; border-top: 1px solid #e2e8f0; }

        .recent-reports h3 { font-size: 22px; margin-bottom: 20px; color: #1e293b; }
        .reports-feed { display: flex; flex-direction: column; gap: 15px; }
        .report-card {
          background: #f8fafc;
          padding: 18px;
          border-radius: 12px;
          border-left: 6px solid #e2e8f0;
        }
        .report-header-mini {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }
        .report-location {
          color: #ef4444 !important;
          font-weight: 800;
        }
        .severity-badge {
          font-size: 12px;
          color: white;
          padding: 2px 10px;
          border-radius: 50px;
          font-weight: 800;
        }
        .report-body-mini { 
          font-size: 16px; 
          color: #ef4444 !important; 
          font-weight: 600; 
        }

        @media (max-width: 480px) {
          .type-grid { grid-template-columns: 1fr; }
          .type-btn { height: 100px; flex-direction: row; justify-content: start; }
          .type-btn .emoji { font-size: 32px; }
        }
      `}</style>
    </div>
  );
};

export default ReportCrisis;
