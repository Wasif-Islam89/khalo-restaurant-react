import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../../styles/components/auth-toast.css';
import { resolveAssetPath } from '../../utils/assetPath';
import Toast from '../common/Toast';

export default function AuthLayout({
  variant = 'auth',
  heroTitle,
  heroSubtitle,
  trustText = 'Trusted by hungry foodies across Karachi',
  children,
}) {
  const [logoError, setLogoError] = useState(false);
  const isSignup = variant === 'signup';

  const brandPanel = (
    <div className="auth-brand-panel">
      <div className="auth-glow-top"></div>
      <div className="auth-glow-bottom"></div>

      <div className="auth-floating-bg">
        <i className="fa-solid fa-burger float-icon icon-1" aria-hidden="true"></i>
        <i className="fa-solid fa-pizza-slice float-icon icon-2" aria-hidden="true"></i>
        <i className="fa-solid fa-bowl-food float-icon icon-3" aria-hidden="true"></i>
        <i className="fa-solid fa-cookie-bite float-icon icon-4" aria-hidden="true"></i>
        <i className="fa-solid fa-utensils float-icon icon-5" aria-hidden="true"></i>
      </div>

      <div className="auth-brand-header">
        {!logoError ? (
          <img
            id="loginLogoImg"
            className="auth-logo-img"
            alt="KhaLo Logo"
            src={resolveAssetPath('khalo_logo.png')}
            onError={() => setLogoError(true)}
          />
        ) : (
          <div className="auth-logo-fallback visible" id="loginLogoFallback">
            K
          </div>
        )}
        <div>
          <span className="auth-brand-name">
            Kha<span style={{ color: 'var(--on-surface)' }}>Lo</span>
          </span>
          <p className="auth-brand-sub">Food Platform</p>
        </div>
      </div>

      <div className="auth-hero">
        {heroTitle}
        <p>{heroSubtitle}</p>
      </div>

      <div className="auth-trust">
        <i className="fa-solid fa-circle-check" aria-hidden="true"></i>
        <p>{trustText}</p>
      </div>
    </div>
  );

  if (isSignup) {
    return (
      <>
        <Toast variant="auth" />
        <main className="signup-main">
          <div className="signup-grid">
            {brandPanel}
            <div className="signup-form-panel">
              <div className="signup-mobile-header">
                <div className="signup-mobile-brand">
                  <div className="signup-mobile-logo">
                    <img alt="KhaLo" src={resolveAssetPath('khalo_logo.png')} />
                  </div>
                  <span style={{ fontWeight: 700, color: 'var(--primary)' }}>KhaLo</span>
                </div>
                <Link
                  className="link-accent"
                  style={{ color: 'var(--primary-container)', fontWeight: 600, fontSize: '14px' }}
                  to="/login"
                >
                  Sign In
                </Link>
              </div>
              <div className="signup-form-wrap">{children}</div>
            </div>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Toast variant="auth" />

      <main className="auth-main">
        <div className="auth-shell">
          {brandPanel}

          <div className="auth-form-panel">
            <div className="auth-form-wrap">
              <div className="auth-mobile-header">
                <div className="auth-mobile-brand">
                  <div className="auth-mobile-logo">K</div>
                  <span style={{ fontWeight: 700 }}>KhaLo</span>
                </div>
              </div>

              {children}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
