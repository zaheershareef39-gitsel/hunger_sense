import React, { useState, useEffect } from 'react';
import { MapPin, Clock, Truck, Heart, LayoutGrid, Info, Apple, CheckCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
const DonorConnect = ({ onSetLocation, user }) => {
  const { t } = useTranslation();
  const [mode, setMode] = useState('give'); // 'give' or 'need'
  const [foodType, setFoodType] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [activeDonations, setActiveDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  const [giveForm, setGiveForm] = useState({ qty: '', until: '', phone: '', city: 'Mumbai' });
  const [needForm, setNeedForm] = useState({ desc: '', city: 'Mumbai' });

  const foodTypes = [
    { id: 'cooked', label: 'Cooked Meal', emoji: '🍜' },
    { id: 'raw', label: 'Raw Veggies', emoji: '🥦' },
    { id: 'packaged', label: 'Packaged Food', emoji: '🍞' },
    { id: 'surplus', label: 'Event Surplus', emoji: '🎂' }
  ];

  const reductionTips = [
    { emoji: '🛍️', title: "Buy Only Essential", text: "Avoid impulse buying to prevent spoilage." },
    { emoji: '🥫', title: "Store Properly", text: "Use airtight containers for longer life." },
    { emoji: '🥘', title: "Right Portions", text: "Cook exactly what you can finish." },
    { emoji: '🤝', title: "Donate Surplus", text: "Share your extra food immediately." }
  ];

  const ngoPartners = [
    { name: "WFP", color: "#007DBC" },
    { name: "Feeding India", color: "#F26522" },
    { name: "Robin Hood Army", color: "#000000" },
    { name: "Akshaya Patra", color: "#F05A28" }
  ];

  const fetchDonations = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/donations');
      const data = await res.json();
      setActiveDonations(data.map(d => ({
        ...d,
        name: d.item_name,
        qty: d.qty_label,
        time: d.created_at ? new Date(d.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Live'
      })));
      setLoading(false);
    } catch (err) {
      console.error("Fetch donations failed:", err);
    }
  };

  useEffect(() => {
    fetchDonations();
    const interval = setInterval(fetchDonations, 30000);
    return () => clearInterval(interval);
  }, []);

  const handlePostDonation = async (e) => {
    e.preventDefault();
    const selectedType = foodTypes.find(t => t.id === foodType);
    
    try {
      const donationData = {
        device_id: user?.device_id || 'unknown',
        item_name: selectedType ? `${selectedType.emoji} ${selectedType.label}` : "General Donation",
        qty_label: giveForm.qty,
        qty_value: parseInt(giveForm.qty.split('-')[1] || giveForm.qty.split(' ')[1] || 1),
        city: giveForm.city || "Mumbai",
        type: 'donation',
        tag: selectedType ? selectedType.label : "Food"
      };

      await fetch('http://localhost:5000/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(donationData)
      });

      setShowToast(true);
      setFoodType('');
      setGiveForm({ qty: '', until: '', phone: '', city: 'Mumbai' });
      fetchDonations();
    } catch (error) {
      console.error("Error posting donation:", error);
    }
  };

  const handlePostRequest = async (e) => {
    e.preventDefault();
    try {
      const requestData = {
        device_id: user?.device_id || 'unknown',
        item_name: `🙏 REQUEST: ${needForm.desc}`,
        qty_label: "Urgent",
        qty_value: 5,
        city: needForm.city || "Mumbai",
        type: 'request',
        tag: "Request"
      };

      await fetch('http://localhost:5000/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestData)
      });

      setShowToast(true);
      setNeedForm({ desc: '', city: 'Mumbai' });
      fetchDonations();
    } catch (error) {
      console.error("Error posting request:", error);
    }
  };

  return (
    <div className="donor-connect-page">
      <div className="food-waste-hero" style={{ backgroundImage: "url('/assets/food-waste-split.png')" }}>
        <div className="hero-gradient-overlay"></div>
        <div className="hero-stat-text">
          40% of food is wasted while 735 million go hungry
        </div>
      </div>
      <header className="donor-header">
        <div className="container">
          <div className="sdg-badge-large">{t('donorConnect.tagline')}</div>
          <h1>{t('donorConnect.title')}</h1>
          <p className="waste-stat">
            {t('donorConnect.stats')}
          </p>
        </div>
      </header>

      <div className="container main-content">
        {/* Toggle Switch */}
        <div className="mode-toggle-container">
          <button 
            className={`toggle-btn ${mode === 'give' ? 'give-active' : ''}`}
            onClick={() => setMode('give')}
          >
            {t('donorConnect.iHaveFood')}
          </button>
          <button 
            className={`toggle-btn ${mode === 'need' ? 'need-active' : ''}`}
            onClick={() => setMode('need')}
          >
            {t('donorConnect.iNeedFood')}
          </button>
        </div>

        {mode === 'give' ? (
          <form className="donation-form fade-in" onSubmit={handlePostDonation}>
            <h3>{t('donorConnect.whatDonating')}</h3>
            <div className="food-type-grid">
              {foodTypes.map(t => (
                <button 
                  key={t.id}
                  type="button"
                  className={`food-type-btn ${foodType === t.id ? 'active' : ''}`}
                  onClick={() => setFoodType(t.id)}
                >
                  <span className="emoji">{t.emoji}</span>
                  <span className="label">{t.label}</span>
                </button>
              ))}
            </div>

            <div className="form-group-row">
              <div className="input-group">
                <label>{t('donorConnect.howMany')}</label>
                <select 
                  required 
                  value={giveForm.qty} 
                  onChange={(e) => setGiveForm({...giveForm, qty: e.target.value})}
                >
                  <option value="">Select quantity</option>
                  <option value="Feeds 1-5">Feeds 1-5</option>
                  <option value="Feeds 5-15">Feeds 5-15</option>
                  <option value="Feeds 15-50">Feeds 15-50</option>
                  <option value="Feeds 50+">Feeds 50+</option>
                </select>
              </div>
              <div className="input-group">
                <label>{t('donorConnect.availableUntil')}</label>
                <input 
                  type="time" 
                  required 
                  value={giveForm.until}
                  onChange={(e) => setGiveForm({...giveForm, until: e.target.value})}
                />
              </div>
            </div>

            <div className="form-group-row">
              <div className="input-group">
                <label>City</label>
                <select 
                  required 
                  value={giveForm.city} 
                  onChange={(e) => setGiveForm({...giveForm, city: e.target.value})}
                >
                  <option value="Mumbai">Mumbai</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Bangalore">Bangalore</option>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Chennai">Chennai</option>
                </select>
              </div>
              <div className="input-group">
                <label>{t('donorConnect.phone')}</label>
                <input 
                  type="tel" 
                  placeholder="Enter 10 digit number" 
                  required 
                  value={giveForm.phone}
                  onChange={(e) => setGiveForm({...giveForm, phone: e.target.value})}
                />
              </div>
            </div>

            <button type="submit" className="post-btn" disabled={!foodType}>
              {t('donorConnect.postDonation')}
            </button>
          </form>
        ) : (
          <form className="need-view fade-in" onSubmit={handlePostRequest}>
            <div className="need-header-msg">
              <h3>{t('donorConnect.iNeedFood')}</h3>
              <p>Post a request for food essentials for your family or community.</p>
            </div>
            <div className="input-group">
              <label>What do you need? (e.g. Milk, Rice, Prepared Meal)</label>
              <input 
                type="text" 
                placeholder="Describe your requirement" 
                required
                value={needForm.desc}
                onChange={(e) => setNeedForm({ ...needForm, desc: e.target.value })}
              />
            </div>
            <div className="input-group">
              <label>City</label>
              <select 
                required 
                value={needForm.city} 
                onChange={(e) => setNeedForm({...needForm, city: e.target.value})}
              >
                <option value="Mumbai">Mumbai</option>
                <option value="Delhi">Delhi</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Chennai">Chennai</option>
              </select>
            </div>
            <button type="submit" className="post-btn need-theme">{t('donorConnect.postRequest')}</button>
          </form>
        )}

        <hr className="divider" />

        {/* Live Feed */}
        <section className="live-donations">
          <h2>{t('donorConnect.nearYou')}</h2>
          <div className="donations-list">
            {loading ? (
              <div className="loading-spinner">Syncing with Community Feed...</div>
            ) : activeDonations.length === 0 ? (
              <p style={{textAlign: 'center', padding: '20px', color: '#64748b'}}>No active donations yet. Be the first!</p>
            ) : activeDonations.map(d => (
              <div key={d.id} className="donation-card">
                <div className="card-top">
                  <div className="card-info">
                    <h4>{d.name}</h4>
                    <span className="qty-tag">{d.qty}</span>
                  </div>
                  <div className="card-timer">
                    <Clock size={16} /> {d.expiry_mins}m left
                  </div>
                </div>
                <div className="card-meta">
                  <span>{d.city}</span> • <span>{d.time}</span>
                </div>
                <button className="claim-btn">{t('donorConnect.claim')}</button>
              </div>
            ))}
          </div>
        </section>

        {/* Tips Section */}
        <section className="tips-section">
          <h2>Help Reduce Food Waste</h2>
          <div className="tips-grid">
            {reductionTips.map((tip, i) => (
              <div key={i} className="tip-card">
                <span className="tip-emoji">{tip.emoji}</span>
                <h5>{tip.title}</h5>
                <p>{tip.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* NGO Strip */}
        <section className="ngo-partner-section">
          <h3>Our Distribution Partners</h3>
          <div className="ngo-scroller">
            <div className="ngo-track">
              {ngoPartners.concat(ngoPartners).map((ngo, i) => (
                <div key={i} className="ngo-card">
                  <span className="ngo-name" style={{ color: ngo.color }}>{ngo.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {showToast && (
        <div className="toast-notification">
          <CheckCircle size={20} /> Donation Posted Successfully!
        </div>
      )}

      <style jsx>{`
        .donor-connect-page { background: #fdfdfd; padding-bottom: 60px; }
        
        .food-waste-hero {
          height: 400px;
          background-size: cover;
          background-position: center;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background-attachment: fixed;
        }

        .hero-gradient-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, transparent, rgba(10, 31, 20, 0.9));
        }

        .hero-stat-text {
          position: relative;
          z-index: 2;
          color: white;
          font-size: 36px;
          font-weight: 900;
          max-width: 800px;
          text-align: center;
          text-shadow: 0 4px 20px rgba(0,0,0,0.5);
          line-height: 1.2;
        }

        .donor-header { background: #1a4a2e; color: white; padding: 60px 20px; text-align: center; }
        .sdg-badge-large { background: #4ca146; color: white; padding: 4px 16px; border-radius: 50px; display: inline-block; font-weight: 800; font-size: 14px; margin-bottom: 15px; }
        .donor-header h1 { font-size: 38px; font-weight: 800; margin-bottom: 10px; }
        .waste-stat { font-size: 20px; color: #a4f4b6; }

        .main-content { max-width: 800px; margin-top: -30px; position: relative; z-index: 5; }

        .mode-toggle-container {
          background: white;
          padding: 8px;
          border-radius: 60px;
          display: flex;
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
          margin-bottom: 40px;
        }
        .toggle-btn {
          flex: 1;
          height: 60px;
          border-radius: 50px;
          font-weight: 800;
          font-size: 18px;
          background: transparent;
          color: #475569;
          transition: 0.3s;
        }
        .give-active { background: #22c55e; color: white; }
        .need-active { background: #f97316; color: white; }

        .donation-form, .need-view {
          background: white;
          padding: 40px;
          border-radius: 24px;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
          border: 1px solid #e2e8f0;
        }
        .donation-form h3 { margin-bottom: 24px; color: #1e293b; }

        .food-type-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 15px;
          margin-bottom: 30px;
        }
        .food-type-btn {
          height: 120px;
          background: #f8fafc;
          border: 3px solid transparent;
          border-radius: 16px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .food-type-btn.active { border-color: #22c55e; background: #f0fdf4; }
        .food-type-btn .emoji { font-size: 40px; }
        .food-type-btn .label { font-weight: 800; font-size: 16px; color: #334155; }

        .form-group-row { display: flex; gap: 20px; margin-bottom: 20px; }
        .input-group { flex: 1; display: flex; flex-direction: column; gap: 8px; margin-bottom: 20px; }
        .input-group label { font-weight: 700; color: #64748b; font-size: 15px; }
        .input-group select, .input-group input { height: 56px; border: 2px solid #e2e8f0; border-radius: 12px; padding: 0 15px; font-size: 16px; }

        .location-btn-outline { width: 100%; height: 56px; background: transparent; border: 2px dashed #cbd5e1; color: #475569; font-weight: 800; margin-bottom: 30px; gap: 10px; }

        .post-btn { width: 100%; height: 64px; background: #22c55e; color: white; font-weight: 800; font-size: 20px; margin-top: 10px; }
        .post-btn.need-theme { background: #f97316; }

        .divider { margin: 60px 0; border: none; border-top: 1px solid #e2e8f0; }

        .live-donations h2 { font-size: 24px; color: #1e293b; margin-bottom: 24px; font-weight: 800; }
        .donations-list { display: flex; flex-direction: column; gap: 15px; }
        .donation-card {
          background: white;
          padding: 24px;
          border-radius: 16px;
          border-left: 6px solid #22c55e;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
          border: 1px solid #e2e8f0;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .card-top { display: flex; justify-content: space-between; align-items: start; }
        .card-info h4 { font-size: 18px; font-weight: 800; margin-bottom: 4px; }
        .qty-tag { background: #f1f5f9; padding: 2px 8px; border-radius: 4px; font-size: 13px; font-weight: 700; color: #475569; }
        .card-timer { background: #fee2e2; color: #ef4444; padding: 4px 10px; border-radius: 50px; font-size: 13px; font-weight: 800; display: flex; align-items: center; gap: 6px; }
        .card-meta { font-size: 14px; color: #94a3b8; font-weight: 600; }
        .claim-btn { width: 100%; height: 48px; background: #f97316; color: white; font-weight: 800; margin-top: 8px; }

        .tips-section { margin-top: 60px; }
        .tips-section h2 { font-size: 24px; font-weight: 800; margin-bottom: 24px; text-align: center; }
        .tips-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
        .tip-card { background: #f8fafc; padding: 24px; border-radius: 16px; text-align: center; }
        .tip-emoji { font-size: 32px; display: block; margin-bottom: 12px; }
        .tip-card h5 { font-size: 18px; font-weight: 800; margin-bottom: 8px; color: #1e293b; }
        .tip-card p { font-size: 14px; color: #64748b; line-height: 1.4; }

        .ngo-partner-section { margin-top: 60px; overflow: hidden; }
        .ngo-partner-section h3 { text-align: center; margin-bottom: 30px; font-weight: 800; color: #94a3b8; font-size: 18px; }
        .ngo-scroller { width: 100%; overflow: hidden; white-space: nowrap; padding: 20px 0; }
        .ngo-track { display: flex; animation: scrollNGO 20s linear infinite; gap: 40px; }
        @keyframes scrollNGO { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .ngo-card { min-width: 180px; height: 80px; background: white; border-radius: 12px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); border: 1px solid #f1f5f9; }
        .ngo-name { font-weight: 900; font-size: 20px; }

        .toast-notification {
          position: fixed;
          bottom: 40px;
          left: 50%;
          transform: translateX(-50%);
          background: #1e293b;
          color: white;
          padding: 16px 30px;
          border-radius: 50px;
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 800;
          box-shadow: 0 10px 25px rgba(0,0,0,0.3);
          z-index: 10000;
          animation: slideUp 0.3s ease-out;
        }

        @keyframes slideUp { from { bottom: -20px; opacity: 0; } to { bottom: 40px; opacity: 1; } }

        @media (min-width: 1024px) {
          .tips-grid { grid-template-columns: repeat(4, 1fr); }
        }
        @media (max-width: 480px) {
          .food-type-grid { grid-template-columns: 1fr; }
          .form-group-row { flex-direction: column; gap: 0; }
        }
      `}</style>
    </div>
  );
};

export default DonorConnect;
