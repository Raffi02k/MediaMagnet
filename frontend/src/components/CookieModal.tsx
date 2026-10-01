import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  savedAt: string;
}

const STORAGE_KEY = 'mediamagnet_cookie_preferences';

export function openCookieModal() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('mediamagnet:open-cookie-modal'));
  }
}

export function CookieModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    // Check if user already made a choice
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as CookiePreferences;
        setAnalytics(Boolean(parsed.analytics));
        setMarketing(Boolean(parsed.marketing));
      }
    } catch {
      // Ignore storage errors in private browsing
    }

    function handleOpen() {
      setIsOpen(true);
    }

    window.addEventListener('mediamagnet:open-cookie-modal', handleOpen);
    return () => {
      window.removeEventListener('mediamagnet:open-cookie-modal', handleOpen);
    };
  }, []);

  if (!isOpen) return null;

  const savePreferences = (allowAnalytics: boolean, allowMarketing: boolean) => {
    try {
      const prefs: CookiePreferences = {
        necessary: true,
        analytics: allowAnalytics,
        marketing: allowMarketing,
        savedAt: new Date().toISOString()
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore
    }
    setIsOpen(false);
  };

  const handleAcceptAll = () => {
    setAnalytics(true);
    setMarketing(true);
    savePreferences(true, true);
  };

  const handleSaveChoices = () => {
    savePreferences(analytics, marketing);
  };

  return (
    <div
      className="cookie-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-modal-title"
      onClick={e => {
        if (e.target === e.currentTarget) setIsOpen(false);
      }}
    >
      <div className="cookie-modal-card">
        <div className="cookie-modal-top">
          <div>
            <h2 id="cookie-modal-title">Cookie-inställningar</h2>
            <p>
              Välj vilka cookies du tillåter. Läs mer i vår{' '}
              <Link to="/integritet" onClick={() => setIsOpen(false)}>
                integritetspolicy
              </Link>
              .
            </p>
          </div>
          <button
            type="button"
            className="cookie-close-btn"
            onClick={() => setIsOpen(false)}
            aria-label="Stäng cookie-inställningar"
          >
            ×
          </button>
        </div>

        <div className="cookie-items-list">
          {/* Nödvändiga */}
          <div className="cookie-item-box">
            <div className="cookie-item-info">
              <strong>Nödvändiga</strong>
              <p>Krävs för att sajten ska fungera, t.ex. säkerhet och dina cookie-val. Kan inte stängas av.</p>
            </div>
            <label className="cookie-toggle" aria-label="Nödvändiga cookies">
              <input type="checkbox" checked disabled readOnly />
              <span className="cookie-toggle-slider" />
            </label>
          </div>

          {/* Analys */}
          <div className="cookie-item-box">
            <div className="cookie-item-info">
              <strong>Analys</strong>
              <p>Hjälper oss förstå hur sajten används så att vi kan förbättra den (Google Analytics, Plausible).</p>
            </div>
            <label className="cookie-toggle" aria-label="Analyscookies">
              <input
                type="checkbox"
                checked={analytics}
                onChange={e => setAnalytics(e.target.checked)}
              />
              <span className="cookie-toggle-slider" />
            </label>
          </div>

          {/* Marknadsföring */}
          <div className="cookie-item-box">
            <div className="cookie-item-info">
              <strong>Marknadsföring</strong>
              <p>Används för att mäta och anpassa annonser i sociala medier och Google.</p>
            </div>
            <label className="cookie-toggle" aria-label="Marknadsföringscookies">
              <input
                type="checkbox"
                checked={marketing}
                onChange={e => setMarketing(e.target.checked)}
              />
              <span className="cookie-toggle-slider" />
            </label>
          </div>
        </div>

        <div className="cookie-modal-actions">
          <button
            type="button"
            className="cookie-btn-secondary"
            onClick={handleSaveChoices}
          >
            Spara val
          </button>
          <button
            type="button"
            className="cookie-btn-primary"
            onClick={handleAcceptAll}
          >
            Acceptera alla
          </button>
        </div>
      </div>
    </div>
  );
}
