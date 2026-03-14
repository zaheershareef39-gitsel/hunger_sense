import React, { useState, useEffect } from 'react';
import { WifiOff, Phone, MapPin, RefreshCcw } from 'lucide-react';

const Offline = () => {
    const [cachedLocations, setCachedLocations] = useState([]);

    useEffect(() => {
        // Simulating loading last saved food locations from localStorage
        const saved = JSON.parse(localStorage.getItem('savedFoodLocations')) || [];
        setCachedLocations(saved);
    }, []);

    const emergencyLines = [
        { name: "India Food Helpline", number: "1967", icon: "🇮🇳" },
        { name: "South Africa Food Crisis", number: "0800767355", icon: "🇿🇦" },
        { name: "Kenya WFP Support", number: "1527", icon: "🇰🇪" }
    ];

    const fallbackFoodListing = [
        {
            name: "Central Food Bank",
            address: "123 Unity St, New Delhi",
            type: "Emergency Rations",
            status: "Always Active"
        },
        {
            name: "Hope Community Kitchen",
            address: "45 Care Road, Nairobi",
            type: "Hot Meals",
            status: "Always Active"
        },
        {
            name: "Cape Town Aid Hub",
            address: "88 Mercy Ave, Cape Town",
            type: "Dry Groceries",
            status: "Always Active"
        }
    ];

    const handleRetry = () => {
        window.location.reload();
    };

    return (
        <div className="offline-container">
            <div className="offline-hero">
                <WifiOff size={64} color="#ef4444" />
                <h1>You are Offline</h1>
                <p>Limited access to cached information. Check your connection to see live updates.</p>
                <button className="retry-btn" onClick={handleRetry}>
                    <RefreshCcw size={20} /> Retry Connection
                </button>
            </div>

            <section className="cached-data">
                <h2>Last Saved Food Locations</h2>
                {cachedLocations.length > 0 ? (
                    <div className="card-grid">
                        {cachedLocations.map((loc, idx) => (
                            <div key={idx} className="listing-card">
                                <h3>{loc.name}</h3>
                                <p><MapPin size={16} /> {loc.address}</p>
                                <span className="tag">{loc.type}</span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="no-data">Showing fallback data because no recent locations were found.</p>
                )}

                <div className="card-grid">
                    {fallbackFoodListing.map((loc, idx) => (
                        <div key={`fallback-${idx}`} className="listing-card fallback">
                            <h3>{loc.name}</h3>
                            <p><MapPin size={16} /> {loc.address}</p>
                            <span className="tag">{loc.type}</span>
                            <span className="source-tag">CACHED FALLBACK</span>
                        </div>
                    ))}
                </div>
            </section>

            <section className="emergency-section">
                <h2>Emergency Helplines</h2>
                <div className="helpline-grid">
                    {emergencyLines.map((line, idx) => (
                        <div key={idx} className="helpline-card">
                            <span className="country-icon">{line.icon}</span>
                            <h3>{line.name}</h3>
                            <a href={`tel:${line.number}`} className="call-btn">
                                <Phone size={24} /> Call {line.number}
                            </a>
                        </div>
                    ))}
                </div>
            </section>

            <style jsx>{`
                .offline-container {
                    padding: 80px 20px 40px;
                    max-width: 1000px;
                    margin: 0 auto;
                    min-height: 100vh;
                    background: var(--bg-dark-green);
                }
                .offline-hero {
                    text-align: center;
                    padding: 40px;
                    background: rgba(0,0,0,0.2);
                    border-radius: 20px;
                    margin-bottom: 40px;
                    border: 2px dashed rgba(255,255,255,0.1);
                }
                .offline-hero h1 { font-size: 36px; margin: 20px 0; }
                .retry-btn {
                    margin-top: 20px;
                    background: #22c55e;
                    color: white;
                    font-weight: bold;
                    gap: 10px;
                    padding: 0 40px;
                    height: 60px;
                    border-radius: 30px;
                    font-size: 20px;
                }
                .card-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 20px;
                    margin-top: 20px;
                }
                .listing-card {
                    background: white;
                    color: #1a1a1a;
                    padding: 24px;
                    border-radius: 16px;
                    box-shadow: 0 4px 15px rgba(0,0,0,0.3);
                }
                .listing-card.fallback { border-left: 6px solid var(--accent-orange); }
                .listing-card h3 { color: var(--bg-dark-green); margin-bottom: 10px; }
                .listing-card p { display: flex; align-items: center; gap: 8px; font-size: 16px; margin-bottom: 15px; }
                .tag { background: #f3f4f6; padding: 4px 12px; border-radius: 20px; font-size: 14px; font-weight: bold; }
                .source-tag { float: right; font-size: 12px; color: var(--accent-orange); font-weight: bold; }
                
                .emergency-section { margin-top: 60px; }
                .helpline-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                    gap: 20px;
                    margin-top: 20px;
                }
                .helpline-card {
                    background: rgba(255,255,255,0.05);
                    padding: 30px;
                    border-radius: 20px;
                    text-align: center;
                    border: 1px solid rgba(255,255,255,0.1);
                }
                .country-icon { font-size: 40px; display: block; margin-bottom: 10px; }
                .call-btn {
                    margin-top: 20px;
                    background: var(--accent-orange);
                    color: white;
                    height: 64px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;
                    text-decoration: none;
                    border-radius: 12px;
                    font-weight: 800;
                    font-size: 20px;
                }
                h2 { border-left: 5px solid var(--accent-orange); padding-left: 15px; margin-bottom: 20px; }
                .no-data { padding: 20px; background: rgba(0,0,0,0.1); border-radius: 10px; font-style: italic; }
            `}</style>
        </div>
    );
};

export default Offline;
