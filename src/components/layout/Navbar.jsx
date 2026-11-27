import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import { resolveAssetPath } from '../../utils/assetPath';
import LocationDropdown from '../common/LocationDropdown';
import MobileDrawer from './MobileDrawer';

export default function Navbar({ isMobileMenuOpen, onToggleMobileMenu, onCloseMobileMenu }) {
  const { totalItems } = useCart();
  const { favoritesCount } = useFavorites();
  const { currentUser } = useAuth();

  const hasCustomAvatar =
    currentUser?.avatar &&
    currentUser.avatar.trim() !== '' &&
    !currentUser.avatar.includes('photo-1507003211169-0a1dd7228f2d');

  return (
    <header className="navbar-header">
      <div className="navbar-container">
        <div className="navbar-inner">
          <div className="brand">
            <Link to="/home" className="brand-link" title="KhaLo Home" onClick={onCloseMobileMenu}>
              <div className="brand-icon">
                <img src={resolveAssetPath('khalo_logo_clean.png')} alt="KhaLo Logo" />
              </div>
            </Link>
          </div>

          <nav className="desktop-nav" aria-label="Main Navigation">
            <NavLink to="/home" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              Home
            </NavLink>
            <NavLink
              to="/find-my-meal"
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              Find My Meal
            </NavLink>
            <NavLink to="/menu" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              Menu
            </NavLink>
            <NavLink
              to="/deals"
              className={({ isActive }) => `nav-link nav-link-badge${isActive ? ' active' : ''}`}
            >
              Deals
              <span className="badge-hot">Hot</span>
            </NavLink>
          </nav>

          <div className="utility-controls">
            <LocationDropdown />

            <Link to="/favorites" className="icon-btn" title="Favorites" aria-label="Favorites" id="fav-btn">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
              <span className="badge" id="fav-badge">
                {favoritesCount}
              </span>
            </Link>

            <Link to="/cart" className="icon-btn" title="Cart" aria-label="Shopping Cart" id="cart-btn">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              <span className="badge" id="cart-badge">
                {totalItems}
              </span>
            </Link>

            <Link
              to="/profile"
              className={`icon-btn icon-btn-profile${hasCustomAvatar ? ' has-avatar' : ''}`}
              title="My Profile"
              aria-label="Profile"
              id="navProfileBtn"
            >
              {hasCustomAvatar ? (
                <img
                  id="navProfileAvatar"
                  src={currentUser.avatar}
                  alt={currentUser.fullName || 'Profile'}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                />
              ) : (
                <svg id="navProfileIcon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              )}
            </Link>

            <button
              id="hamburger-btn"
              type="button"
              className={`hamburger-btn${isMobileMenuOpen ? ' is-active' : ''}`}
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
              onClick={onToggleMobileMenu}
            >
              <svg className="icon-hamburger" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <svg className="icon-close" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <MobileDrawer isOpen={isMobileMenuOpen} onClose={onCloseMobileMenu} />
    </header>
  );
}
