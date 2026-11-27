import { Link } from 'react-router-dom';
import { resolveAssetPath } from '../../utils/assetPath';

export default function Footer() {
  const handleSocialClick = (e, platform) => {
    e.preventDefault();
    window.open(`https://${platform.toLowerCase()}.com`, '_blank', 'noopener,noreferrer');
  };

  return (
    <footer className="home-footer">
      <div className="footer-wave" aria-hidden="true"></div>
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand">
            <Link to="/home" className="footer-brand-row" aria-label="KhaLo Home">
              <span className="footer-logo-wrap">
                <img
                  src={resolveAssetPath('khalo_logo_clean.png')}
                  alt="KhaLo Logo"
                  className="footer-logo"
                />
              </span>
            </Link>
            <p className="footer-about">
              Helping you decide what to eat. Resolving everyday meal dilemmas with appetizing clarity and smart budget
              picks across Pakistan.
            </p>

            <div className="footer-socials" aria-label="Social media">
              <a
                href="https://facebook.com"
                className="social-btn"
                aria-label="Facebook"
                id="social-facebook"
                onClick={(e) => handleSocialClick(e, 'facebook')}
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                className="social-btn"
                aria-label="Instagram"
                id="social-instagram"
                onClick={(e) => handleSocialClick(e, 'instagram')}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://tiktok.com"
                className="social-btn"
                aria-label="TikTok"
                id="social-tiktok"
                onClick={(e) => handleSocialClick(e, 'tiktok')}
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links: Explore */}
          <nav className="footer-links" aria-label="Explore">
            <span className="footer-links-title">Explore</span>
            <Link to="/home" className="footer-link">
              Home
            </Link>
            <Link to="/find-my-meal" className="footer-link">
              Find My Meal
            </Link>
            <Link to="/menu" className="footer-link">
              Our Menu
            </Link>
            <Link to="/deals" className="footer-link">
              Deals <span className="footer-pill">Hot</span>
            </Link>
            <Link to="/specials" className="footer-link">
              KhaLo Specials
            </Link>
            <Link to="/cart" className="footer-link">
              My Cart
            </Link>
          </nav>

          {/* Links: Account */}
          <nav className="footer-links" aria-label="Account">
            <span className="footer-links-title">Account</span>
            <Link to="/profile#tab-profile" className="footer-link">
              My Profile
            </Link>
            <Link to="/profile#tab-orders" className="footer-link">
              Live Order Tracking
            </Link>
            <Link to="/profile#tab-favorites" className="footer-link">
              Saved Dishes
            </Link>
            <Link to="/profile#tab-addresses" className="footer-link">
              Delivery Addresses
            </Link>
          </nav>

          {/* Links: Support */}
          <nav className="footer-links" aria-label="Support">
            <span className="footer-links-title">Support</span>
            <Link to="/privacy-policy" className="footer-link">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="footer-link">
              Terms of Service
            </Link>
          </nav>

          {/* Contact */}
          <div className="footer-links footer-contact">
            <span className="footer-links-title">Contact Us</span>
            <a href="tel:+922111542556" className="footer-contact-item">
              <span className="material-symbols-outlined">call</span>
              <span>+92-300-000-0000</span>
            </a>
            <a href="mailto:hello@khalo.pk" className="footer-contact-item">
              <span className="material-symbols-outlined">mail</span>
              <span>hello@khalo</span>
            </a>
            <div className="footer-contact-item">
              <span className="material-symbols-outlined">pin_drop</span>
              <span>Karachi</span>
            </div>
            <div className="footer-contact-item">
              <span className="material-symbols-outlined">schedule</span>
              <span>Open daily, 10 AM – 4 AM</span>
            </div>
          </div>
        </div>

        {/* Payment strip */}
        <div className="footer-pay">
          <span className="footer-pay-label">We accept</span>
          <ul className="footer-pay-list">
            <li className="pay-chip">
              <svg className="pay-icon" viewBox="0 0 32 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect width="32" height="20" rx="3.5" fill="#15803D" />
                <rect
                  x="2"
                  y="2"
                  width="28"
                  height="16"
                  rx="2"
                  stroke="#86EFAC"
                  strokeWidth="0.8"
                  strokeDasharray="2 1.5"
                  fill="none"
                />
                <circle cx="16" cy="10" r="4.2" fill="#FFFFFF" />
                <text
                  x="16"
                  y="12.5"
                  fontFamily="'Inter', -apple-system, sans-serif"
                  fontWeight="900"
                  fontSize="7"
                  fill="#15803D"
                  textAnchor="middle"
                >
                  ₨
                </text>
              </svg>
              <span>COD</span>
            </li>
            <li className="pay-chip">
              <svg className="pay-icon" viewBox="0 0 32 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect width="32" height="20" rx="3.5" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="0.8" />
                <path
                  d="M13.2 14.5l1.6-9.5h2.5l-1.6 9.5h-2.5zm7.3-9.3c-.5-.2-1.3-.4-2.3-.4-2.5 0-4.3 1.3-4.3 3.2 0 1.4 1.3 2.2 2.2 2.7.9.5 1.3.8 1.3 1.2 0 .6-.8.9-1.5.9-1 0-1.5-.1-2.3-.5l-.3-.2-.3 1.9c.5.2 1.5.4 2.5.4 2.7 0 4.4-1.3 4.4-3.3 0-1.1-.7-2-2.2-2.7-.9-.5-1.5-.8-1.5-1.3 0-.4.5-.9 1.5-.9.8 0 1.4.2 1.9.4l.2.1.4-1.6zm5.8 4.6l1.2-3.3.7 3.3h-1.9zm2.8 4.7l-1.8-8.5c-.1-.4-.4-.6-.8-.6h-3.1c-.3 0-.5.1-.6.4l-3.5 8.7h2.6l.5-1.4h3.2l.3 1.4h2.3zm-16.7-9.5l-2.4 6.5-.3-1.3c-.4-1.5-1.8-3.1-3.3-3.9l2.2 8.2h2.7l4-9.5h-2.9z"
                  fill="#1434CB"
                />
                <path d="M7.7 5h-4.2l-.1.4c3.3.8 5.4 2.8 6.3 5.2l-.9-4.7c-.2-.7-.6-.9-1.1-.9z" fill="#F7B600" />
              </svg>
              <span>Visa</span>
            </li>
            <li className="pay-chip">
              <svg className="pay-icon" viewBox="0 0 32 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect width="32" height="20" rx="3.5" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="0.8" />
                <circle cx="12" cy="10" r="6" fill="#EB001B" />
                <circle cx="20" cy="10" r="6" fill="#F79E1B" />
                <path d="M16 5.86a6 6 0 0 0 0 8.28 6 6 0 0 0 0-8.28z" fill="#FF5F00" />
              </svg>
              <span>Mastercard</span>
            </li>
          </ul>
        </div>

        <div className="footer-bottom">
          <p>
            © <span id="footer-year">2025</span> KhaLo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
