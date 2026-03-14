import React, { useState, useEffect } from 'react';
import { Search, MapPin, Phone, X, AlertTriangle, Navigation, CheckCircle, Info, Clock } from 'lucide-react';
import { db } from '../firebase.config';
import { collection, onSnapshot, query, addDoc } from "firebase/firestore";
import { useTranslation } from 'react-i18next';

const dummyPoints = [
  {
    id: "dummy-1",
    name: "Akshaya Patra Foundation",
    address: "Industrial Area, Sector 5, Bangalore",
    timing: "08:00 AM - 02:00 PM",
    foodType: "Cooked Meal (Rice & Dal)",
    pricing: "free",
    status: "open",
    distance: "1.5 km",
    phone: "8978215798"
  },
  {
    id: "dummy-2",
    name: "Robin Hood Army - Hub",
    address: "Community Park, Civil Lines, Delhi",
    timing: "07:00 PM - 10:00 PM",
    foodType: "Cooked Meal (Surplus Food)",
    pricing: "free",
    status: "closed",
    distance: "3.2 km",
    phone: "9573453335"
  },
  {
    id: "dummy-3",
    name: "Feeding India by Zomato",
    address: "Urban Center, Worli, Mumbai",
    timing: "11:00 AM - 04:00 PM",
    foodType: "Cooked Meal & Ration",
    pricing: "free",
    status: "open",
    distance: "0.8 km",
    phone: "9515119837"
  },
  {
    id: "dummy-4",
    name: "Govt. Ration Center #12",
    address: "Main Market, Sadar Bazar, Jaipur",
    timing: "09:00 AM - 06:00 PM",
    foodType: "Ration (Wheat, Rice, Sugar)",
    pricing: "low-cost",
    status: "open",
    distance: "2.1 km",
    phone: "+911412233445"
  },
  {
    id: "dummy-5",
    name: "WFP Distribution Point",
    address: "Near Railway Station, Kolkata",
    timing: "08:00 AM - 05:00 PM",
    foodType: "Dry Ration Packs",
    pricing: "low-cost",
    status: "open",
    distance: "4.5 km",
    phone: "+913322114455"
  }
];

const FindFood = () => {
  const { t } = useTranslation();
  const [showAlert, setShowAlert] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'free', 'low-cost'
  const [isMapLoading, setIsMapLoading] = useState(true);
  const [timestamp, setTimestamp] = useState('');

  const [selectedPoint, setSelectedPoint] = useState(null);
  const [confirmedPoint, setConfirmedPoint] = useState(null);
  const [showConfirmToast, setShowConfirmToast] = useState(false);
  const [foodPoints, setFoodPoints] = useState([]);

  useEffect(() => {
    // Show alert after a short delay on page load
    const timer = setTimeout(() => setShowAlert(true), 500);
    
    // Set current timestamp
    const now = new Date();
    setTimestamp(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));

    // REAL-TIME FIRESTORE LISTENER
    const q = query(collection(db, "distributionPoints"));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const dbPoints = [];
      querySnapshot.forEach((doc) => {
        dbPoints.push({ id: doc.id, ...doc.data() });
      });
      setFoodPoints(dbPoints);
    }, (error) => {
      console.error("Firestore Error:", error);
    });

    return () => {
      clearTimeout(timer);
      unsubscribe();
    };
  }, []);

  // Merge dummy data with live DB points
  const combinedPoints = [...foodPoints, ...dummyPoints];

  const filteredPoints = combinedPoints.filter(point => {
    if (filter === 'free') return point.pricing === 'free';
    if (filter === 'low-cost') return point.pricing === 'subsidized';
    return true;
  }).filter(point => 
    point.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    point.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleUseLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setSearchQuery("My Global Coordinates Detected");
      });
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  };

  const handleConfirmLocation = (point) => {
    setConfirmedPoint(point);
    setSelectedPoint(null);
    setShowConfirmToast(true);

    // Open Google Maps navigation
    const query = encodeURIComponent(`${point.name} ${point.address}`);
    const mapUrl = `https://www.google.com/maps/dir/?api=1&destination=${query}`;
    window.open(mapUrl, '_blank');
  };

  return (
    <div className="find-food-page">
      {/* Alert Banner */}
      {showAlert && (
        <div className="alert-banner">
          <div className="alert-content">
            <AlertTriangle size={24} />
            <span><strong>{t('findFood.activeCrisis')}</strong> {t('findFood.lastUpdated')}: {timestamp}</span>
          </div>
          <button className="alert-close" onClick={() => setShowAlert(false)}>
            <X size={20} />
          </button>
        </div>
      )}

      {/* Confirmation Toast */}
      {showConfirmToast && (
        <div className="toast-notification fade-in">
          <CheckCircle size={20} /> 
          <span>{t('findFood.confirmed')}: <strong>{confirmedPoint?.name}</strong></span>
        </div>
      )}

      <div className="container find-food-container">
        {/* Search & Filters */}
        <section className="search-section">
          {confirmedPoint && (
            <div className="confirmed-badge fade-in">
              <MapPin size={16} /> {t('findFood.confirmed')}: {confirmedPoint.name}
              <button onClick={() => setConfirmedPoint(null)} className="clear-confirm"><X size={14} /></button>
            </div>
          )}
          <div className="search-bar-container">
            <div className="search-input-wrapper">
              <Search className="search-icon" size={24} />
              <input 
                type="text" 
                placeholder={t('findFood.searchPlaceholder')}
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="filter-controls">
            <div className="toggle-group">
              <button 
                className={`filter-btn ${filter === 'free' ? 'active' : ''}`}
                onClick={() => setFilter(filter === 'free' ? 'all' : 'free')}
              >
                {t('findFood.freeFood')}
              </button>
              <button 
                className={`filter-btn ${filter === 'low-cost' ? 'active' : ''}`}
                onClick={() => setFilter(filter === 'low-cost' ? 'all' : 'low-cost')}
              >
                {t('findFood.lowCostFood')}
              </button>
            </div>
            <button className="location-btn" onClick={handleUseLocation}>
              <MapPin size={20} /> {t('findFood.useLocation')}
            </button>
          </div>
        </section>

        {/* Map Section */}
        <section className="map-section">
          {isMapLoading && <div className="map-skeleton">Loading Map...</div>}
          <iframe
            key={`${filter}-${searchQuery}`}
            title="Food Locations"
            src={`https://www.google.com/maps?q=${encodeURIComponent(
              (filter === 'free' ? 'Free Food ' : filter === 'low-cost' ? 'Subsidized Food ' : '') + 
              (searchQuery || 'Food distribution centers')
            )}&output=embed`}
            width="100%"
            height="400"
            style={{ border: 0, borderRadius: '12px' }}
            allowFullScreen=""
            loading="lazy"
            onLoad={() => setIsMapLoading(false)}
          ></iframe>
        </section>

        {/* Results List */}
        <section className="results-section">
          <h2 className="results-title">{t('findFood.resultsTitle')} ({filteredPoints.length})</h2>
          
          {filteredPoints.length > 0 ? (
            <div className="food-grid">
              {filteredPoints.map(point => (
              <div 
                key={point.id} 
                className={`food-card ${point.id === confirmedPoint?.id ? 'card-confirmed' : ''} ${point.pricing === 'free' ? 'border-free' : 'border-subsidized'}`}
                onClick={() => setSelectedPoint(point)}
              >
                {point.id === confirmedPoint?.id && <div className="confirmed-tag">CONFIRMED</div>}
                {String(point.id).startsWith('dummy-') && <div className="source-tag">LOCAL DUMMY DATA</div>}
                {!String(point.id).startsWith('dummy-') && <div className="source-tag live">LIVE FIREBASE DATA</div>}
                <div className="card-header">
                  <h3 className="org-name">{point.name}</h3>
                  <span className={`status-badge ${point.status}`}>
                    {point.status.toUpperCase()}
                  </span>
                </div>
                <p className="card-address">{point.address}</p>
                <div className="tag-row">
                  <span className="info-tag">📍 {point.distance}</span>
                  <span className="info-tag">🍱 {point.foodType}</span>
                </div>
                <p className="card-timing">⏰ {point.timing}</p>
                
                <div className="card-actions">
                  <a 
                    href={`tel:${point.phone}`} 
                    className="card-btn-link btn-call" 
                    aria-label={`Call ${point.name}`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Phone size={18} /> {t('findFood.call')}
                  </a>
                  <button 
                    className="card-btn-link btn-details"
                    onClick={(e) => { e.stopPropagation(); setSelectedPoint(point); }}
                  >
                    <Info size={18} /> {t('findFood.details')}
                  </button>
                </div>
              </div>
            ))}
          </div>
          ) : (
            <div className="no-data-card">
              <AlertTriangle size={40} color="#f97316" />
              <h3>No Distribution Points Found</h3>
              <p>We couldn't find any food points in this area. Try searching for another city or check back later.</p>
            </div>
          )}
        </section>
      </div>

      {/* Location Modal Popup */}
      {selectedPoint && (
        <div className="modal-overlay fade-in" onClick={() => setSelectedPoint(null)}>
          <div className="location-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedPoint(null)}>
              <X size={24} />
            </button>
            <div className="modal-header">
              <div className={`status-dot ${selectedPoint.status}`}></div>
              <h2>{selectedPoint.name}</h2>
            </div>
            <div className="modal-body">
              <div className="modal-info-item">
                <MapPin className="icon-green" size={20} />
                <div>
                  <label>Service Location</label>
                  <p>{selectedPoint.address}</p>
                </div>
              </div>
              <div className="modal-info-item">
                <Clock className="icon-orange" size={20} />
                <div>
                  <label>Operating Hours</label>
                  <p>{selectedPoint.timing}</p>
                </div>
              </div>
              <div className="modal-info-item">
                <Navigation className="icon-blue" size={20} />
                <div>
                  <label>Distance</label>
                  <p>{selectedPoint.distance} from your location</p>
                </div>
              </div>
              <div className="modal-info-item">
                <CheckCircle className="icon-green" size={20} />
                <div>
                  <label>Food Provided</label>
                  <p>{selectedPoint.foodType} ({selectedPoint.pricing})</p>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <a 
                className="confirm-loc-btn-link"
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${selectedPoint.name} ${selectedPoint.address}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleConfirmLocation(selectedPoint)}
              >
                {t('findFood.confirmLocation').toUpperCase()}
              </a>
              <a 
                 href={`https://www.google.com/maps/search/?api=1&query=${selectedPoint.name}`}
                 target="_blank"
                 className="view-on-maps-link"
              >
                Open in Maps
              </a>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .find-food-page {
          background-color: #f3f4f6;
          min-height: 100vh;
          padding-bottom: 80px;
          color: #1f2937;
        }

        .alert-banner {
          background-color: #ef4444;
          color: white;
          padding: 12px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          animation: slideDown 0.5s ease-out;
          position: sticky;
          top: 0;
          z-index: 1500;
        }

        .alert-content {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 16px;
        }

        .alert-close {
          background: transparent;
          color: white;
          padding: 8px;
          min-height: auto;
        }

        .toast-notification {
          position: fixed;
          bottom: 40px;
          left: 50%;
          transform: translateX(-50%);
          background: #1a4a2e;
          color: white;
          padding: 16px 30px;
          border-radius: 50px;
          display: flex;
          align-items: center;
          gap: 12px;
          font-weight: 700;
          box-shadow: 0 10px 25px rgba(0,0,0,0.3);
          z-index: 10000;
        }

        .confirmed-badge {
          background: #dcfce7;
          color: #166534;
          padding: 10px 16px;
          border-radius: 8px;
          margin-bottom: 15px;
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 700;
          border: 1px solid #bbf7d0;
        }
        .clear-confirm { background: transparent; padding: 4px; color: #166534; min-height: auto; }

        @keyframes slideDown {
          from { transform: translateY(-100%); }
          to { transform: translateY(0); }
        }

        .find-food-container {
          padding-top: 40px;
        }

        .search-section {
          background: white;
          padding: 30px;
          border-radius: 16px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          margin-bottom: 30px;
        }

        .search-bar-container {
          margin-bottom: 20px;
        }

        .search-input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .search-icon {
          position: absolute;
          left: 15px;
          color: #9ca3af;
        }

        .search-input {
          width: 100%;
          padding: 15px 15px 15px 50px;
          font-size: 20px;
          border: 2px solid #e5e7eb;
          border-radius: 12px;
          outline: none;
          transition: border-color 0.3s;
        }

        .search-input:focus {
          border-color: var(--bg-dark-green);
        }

        .filter-controls {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 15px;
        }

        .toggle-group {
          display: flex;
          gap: 10px;
        }

        .filter-btn {
          min-height: 48px;
          background: #f3f4f6;
          color: #4b5563;
          border: 1px solid #e5e7eb;
          font-weight: 600;
        }

        .filter-btn.active {
          background: var(--bg-dark-green);
          color: white;
          border-color: var(--bg-dark-green);
        }

        .location-btn {
          background: transparent;
          color: var(--bg-dark-green);
          border: 2px solid var(--bg-dark-green);
          font-weight: 700;
          gap: 8px;
        }

        .map-section {
          margin-bottom: 40px;
          position: relative;
        }

        .map-skeleton {
          width: 100%;
          height: 400px;
          background: #e5e7eb;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          position: absolute;
          z-index: 1;
        }

        .loading-spinner-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 60px;
          gap: 20px;
        }

        .spinner {
          width: 50px;
          height: 50px;
          border: 5px solid #e5e7eb;
          border-top: 5px solid var(--bg-dark-green);
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        .no-data-card {
          background: white;
          padding: 60px;
          border-radius: 20px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 15px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .results-title {
          font-size: 28px;
          margin-bottom: 24px;
          color: var(--bg-dark-green);
        }

        .food-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }

        .food-card {
          background: white;
          padding: 24px;
          border-radius: 16px;
          border-left: 8px solid transparent;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          display: flex;
          flex-direction: column;
          gap: 12px;
          cursor: pointer;
          transition: 0.3s;
          position: relative;
        }
        .food-card:hover { transform: translateY(-5px); box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1); }
        .card-confirmed { border: 2px solid #22c55e; background: #f0fdf4; }
        .confirmed-tag { position: absolute; top: -10px; right: 20px; background: #22c55e; color: white; padding: 2px 10px; border-radius: 4px; font-weight: 800; font-size: 11px; z-index: 10; }
        .source-tag { position: absolute; top: 10px; right: 10px; background: #e5e7eb; color: #4b5563; padding: 2px 8px; border-radius: 4px; font-weight: 700; font-size: 10px; }
        .source-tag.live { background: #dcfce7; color: #166534; border: 1px solid #bbf7d0; }

        .border-free { border-left-color: #22c55e; }
        .border-subsidized { border-left-color: #f97316; }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: start;
          gap: 10px;
        }

        .org-name {
          font-size: 22px;
          font-weight: 800;
          color: #111827;
        }

        .status-badge {
          padding: 4px 10px;
          border-radius: 6px;
          font-size: 14px;
          font-weight: 800;
          color: white;
        }

        .status-badge.open { background: #22c55e; }
        .status-badge.closed { background: #ef4444; }

        .card-address {
          font-size: 16px;
          color: #4b5563;
        }

        .tag-row {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .info-tag {
          background: #f3f4f6;
          padding: 6px 12px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
        }

        .card-timing {
          font-weight: 700;
          color: #374151;
        }

        .card-actions {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-top: 10px;
        }

        .card-btn-link {
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border-radius: 8px;
          font-weight: 700;
          text-decoration: none;
          color: white;
        }

        .btn-call { background: #f97316; }
        .btn-details { background: #22c55e; }

        /* Modal Styles */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 3000;
          padding: 20px;
        }

        .location-modal {
          background: white;
          width: 100%;
          max-width: 500px;
          border-radius: 24px;
          padding: 40px;
          position: relative;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        }

        .modal-close {
          position: absolute;
          top: 20px;
          right: 20px;
          background: #f3f4f6;
          color: #4b5563;
          padding: 8px;
          min-height: auto;
        }

        .modal-header { display: flex; align-items: center; gap: 12px; margin-bottom: 30px; }
        .status-dot { width: 12px; height: 12px; border-radius: 50%; }
        .status-dot.open { background: #22c55e; }
        .status-dot.closed { background: #ef4444; }
        .modal-header h2 { font-size: 26px; font-weight: 800; color: #111827; }

        .modal-body { display: flex; flex-direction: column; gap: 20px; margin-bottom: 40px; }
        .modal-info-item { display: flex; gap: 15px; }
        .modal-info-item label { display: block; font-size: 13px; font-weight: 700; color: #9ca3af; text-transform: uppercase; }
        .modal-info-item p { font-size: 18px; font-weight: 600; color: #374151; }
        
        .icon-green { color: #22c55e; }
        .icon-orange { color: #f97316; }
        .icon-blue { color: #3b82f6; }

        .modal-footer { display: flex; flex-direction: column; gap: 15px; }
        .confirm-loc-btn-link {
          height: 64px;
          background: #22c55e;
          color: white;
          font-weight: 800;
          font-size: 18px;
          border-radius: 12px;
          box-shadow: 0 10px 15px -3px rgba(34, 197, 94, 0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
        }
        .view-on-maps-link { text-align: center; color: #22c55e; font-weight: 700; text-decoration: none; }

        @media (min-width: 768px) {
          .food-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (min-width: 1024px) {
          .food-grid { grid-template-columns: repeat(3, 1fr); }
        }
      `}</style>
    </div>
  );
};

export default FindFood;
