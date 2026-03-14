import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import VoiceAI from './components/VoiceAI';
import FindFood from './components/FindFood';
import ReportCrisis from './components/ReportCrisis';
import CrisisFeed from './components/CrisisFeed';
import DonorConnect from './components/DonorConnect';
import Dashboard from './components/Dashboard';
import PovertySupport from './components/PovertySupport';
import About from './components/About';
import Offline from './components/Offline';
import { getIdentity } from './utils/identityProvider';

function App() {
  const [view, setView] = useState('home'); // 'home', 'voice', 'find-food', 'report', 'feed', 'waste', 'dashboard', 'poverty', 'about'
  const [user, setUser] = useState(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  React.useEffect(() => {
    getIdentity().then(u => setUser(u));

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const navProps = {
    onVoiceClick: () => setView('voice'),
    onFindFoodClick: () => setView('find-food'),
    onHomeClick: () => setView('home'),
    onReportClick: () => setView('report'),
    onFeedClick: () => setView('feed'),
    onWasteClick: () => setView('waste'),
    onDashboardClick: () => setView('dashboard'),
    onPovertyClick: () => setView('poverty'),
    onAboutClick: () => setView('about')
  };

  const renderView = () => {
    switch(view) {
      case 'voice':
        return (
          <div className="voice-container">
            <button 
              className="back-btn" 
              onClick={() => setView('home')}
              aria-label="Back to Home"
            >
              ✕ Back
            </button>
            <VoiceAI />
          </div>
        );
      case 'find-food':
        return (
          <>
            <Navbar {...navProps} />
            <main>
              <FindFood />
            </main>
            <Footer />
          </>
        );
      case 'report':
        return (
          <>
            <Navbar {...navProps} />
            <main>
              <ReportCrisis user={user} />
            </main>
            <Footer />
          </>
        );
      case 'feed':
        return (
          <>
            <Navbar {...navProps} />
            <main>
              <CrisisFeed />
            </main>
            <Footer />
          </>
        );
      case 'waste':
        return (
          <>
            <Navbar {...navProps} />
            <main>
              <DonorConnect user={user} onSetLocation={() => setView('find-food')} />
            </main>
            <Footer />
          </>
        );
      case 'dashboard':
        return (
          <>
            <Navbar {...navProps} />
            <main>
              <Dashboard user={user} />
            </main>
            <Footer />
          </>
        );
      case 'poverty':
        return (
          <>
            <Navbar {...navProps} />
            <main>
              <PovertySupport />
            </main>
            <Footer />
          </>
        );
      case 'about':
        return (
          <>
            <Navbar {...navProps} />
            <main>
              <About />
            </main>
            <Footer />
          </>
        );
      default:
        return (
          <>
            <Navbar {...navProps} />
            <main>
              <Hero 
                onFindFoodClick={() => setView('find-food')} 
                onReportClick={() => setView('report')} 
                onDashboardClick={() => setView('dashboard')}
                onPovertyClick={() => setView('poverty')}
              />
            </main>
            <Footer />
            
            {/* Floating Action Button for Voice Help on Mobile */}
            <button 
              className="voice-fab" 
              onClick={() => setView('voice')}
              aria-label="Open Voice Help"
            >
              🎤
            </button>
          </>
        );
    }
  };

  return (
    <div className="app">
      {!isOnline ? <Offline /> : renderView()}

      <style jsx>{`
        .voice-fab {
          position: fixed;
          bottom: 30px;
          right: 30px;
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background: var(--accent-orange);
          font-size: 32px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.4);
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .back-btn {
          position: fixed;
          top: 100px;
          right: 20px;
          z-index: 3001;
          background: white;
          color: black;
          font-weight: bold;
          height: 50px;
          padding: 0 20px;
          border-radius: 25px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.5);
        }
        @media (min-width: 1024px) {
          .voice-fab { display: none; }
        }
      `}</style>
    </div>
  );
}

export default App;
