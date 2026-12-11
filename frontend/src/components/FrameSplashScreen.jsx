import { useEffect, useState } from 'react';

export default function FrameSplashScreen({ mode = 'welcome', onContinue }) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (mode !== 'welcome') return;
    const fadeTimer = setTimeout(() => setExiting(true), 2600);
    const doneTimer = setTimeout(() => onContinue(), 3100);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [mode, onContinue]);

  const handleAction = () => {
    if (mode === 'welcome') {
      setExiting(true);
      setTimeout(onContinue, 350);
    } else {
      onContinue();
    }
  };

  return (
    <div className={`splash-overlay ${exiting ? 'exiting' : ''}`}>
      <img
        src="/images/splash-hero.jpg"
        alt="OpticAura Signature Lens Frame"
        className="splash-bg"
      />
      <div className="splash-gradient" />
      <div className="splash-content">
        <p className="splash-kicker">
          {mode === 'welcome' ? 'Welcome to OpticAura' : 'Thank You for Visiting'}
        </p>
        <h1 className="splash-title">
          {mode === 'welcome'
            ? 'Precision Lens & Iconic Frames'
            : 'See the World Clearly'}
        </h1>
        <p className="splash-subtitle">
          {mode === 'welcome'
            ? 'Curated eyewear frames paired with custom lenses crafted from your hospital or clinic eyesight prescription.'
            : 'Thank you for choosing OpticAura. Your custom frames and hospital-verified lenses are crafted with care.'}
        </p>

        {mode === 'welcome' && (
          <div className="splash-progress-track">
            <div className="splash-progress-fill" />
          </div>
        )}

        <button className="btn-splash" onClick={handleAction}>
          {mode === 'welcome' ? 'Enter Home Page' : 'Re-open App'}
        </button>
      </div>
    </div>
  );
}
