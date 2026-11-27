import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/splash.css';
import { resolveAssetPath } from '../utils/assetPath';

const STATUS_MESSAGES = [
  'Deciding delicious choices...',
  'Curating Karahi & Biryani...',
  'Matching your spice level...',
  'Ready to KhaLo!',
];

const SPLASH_DURATION_MS = 6000;

export default function SplashPage() {
  const navigate = useNavigate();
  const [messageIndex, setMessageIndex] = useState(0);
  const [textVisible, setTextVisible] = useState(false);
  const [pageFadingOut, setPageFadingOut] = useState(false);

  useEffect(() => {
    let swapTimer = null;
    let navTimer = null;

    // Fade in the first message
    const initialFadeTimer = setTimeout(() => {
      setTextVisible(true);
    }, 300);

    // Cycle through status messages every 1.5 seconds
    const messageInterval = setInterval(() => {
      setTextVisible(false);
      swapTimer = setTimeout(() => {
        setMessageIndex((prev) => (prev + 1) % STATUS_MESSAGES.length);
        setTextVisible(true);
      }, 200);
    }, 1500);

    // After 6 seconds, fade out and redirect to /signup
    const redirectTimer = setTimeout(() => {
      clearInterval(messageInterval);
      setPageFadingOut(true);

      navTimer = setTimeout(() => {
        navigate('/signup', { replace: true });
      }, 500);
    }, SPLASH_DURATION_MS);

    return () => {
      clearTimeout(initialFadeTimer);
      clearTimeout(swapTimer);
      clearTimeout(redirectTimer);
      clearTimeout(navTimer);
      clearInterval(messageInterval);
    };
  }, [navigate]);

  return (
    <main
      className="splash-main"
      style={{
        transition: 'opacity 0.5s ease',
        opacity: pageFadingOut ? 0 : 1,
      }}
    >
      <div className="splash-wrapper">
        <div className="splash-container">
          {/* Floating Background Elements */}
          <div className="auth-floating-bg">
            <i className="fa-solid fa-burger float-icon icon-1" aria-hidden="true"></i>
            <i className="fa-solid fa-pizza-slice float-icon icon-2" aria-hidden="true"></i>
            <i className="fa-solid fa-bowl-food float-icon icon-3" aria-hidden="true"></i>
            <i className="fa-solid fa-cookie-bite float-icon icon-4" aria-hidden="true"></i>
            <i className="fa-solid fa-utensils float-icon icon-5" aria-hidden="true"></i>
          </div>

          {/* Center Content */}
          <div className="splash-center">
            {/* Logo */}
            <div className="logo-wrapper">
              <div className="logo-glow"></div>
              <div className="logo-inner">
                <img
                  id="khalo-logo-img"
                  alt="KhaLo Logo"
                  src={resolveAssetPath('khalo_logo_clean.png')}
                />
              </div>
            </div>

            {/* Tagline */}
            <p className="splash-tagline">Aaj Kiya Khana Hai</p>

            {/* Spinner & Status */}
            <div className="spinner-area">
              <div className="spinner-container">
                <svg className="spinner-svg" viewBox="0 0 36 36">
                  <circle
                    cx="18"
                    cy="18"
                    r="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                  ></circle>
                  <circle
                    cx="18"
                    cy="18"
                    r="14"
                    fill="none"
                    stroke="#FF6B35"
                    strokeWidth="3.5"
                    strokeDasharray="88"
                    strokeDashoffset="62"
                    strokeLinecap="round"
                  ></circle>
                </svg>
                <span className="spinner-center-dot"></span>
              </div>
              <div className="status-text-area">
                <span
                  className="status-text"
                  id="splash-status-text"
                  style={{
                    opacity: textVisible ? 1 : 0,
                    transform: textVisible ? 'translateY(0px)' : 'translateY(4px)',
                  }}
                >
                  {STATUS_MESSAGES[messageIndex]}
                </span>
                <span className="status-subtext">Loading...</span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="splash-footer">
            <div className="footer-locations">
              <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
              <span className="city">Karachi</span>
            </div>
          </footer>
        </div>
      </div>
    </main>
  );
}
