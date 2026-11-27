import { NavLink } from 'react-router-dom';
import { useFavorites } from '../../context/FavoritesContext';
import { useLocationContext } from '../../context/LocationContext';

export default function MobileDrawer({ isOpen, onClose, onOpenLocationModal }) {
  const { favoritesCount } = useFavorites();
  const { location } = useLocationContext();

  const handleOpenLocation = () => {
    onClose();
    if (onOpenLocationModal) {
      onOpenLocationModal();
    } else {
      window.dispatchEvent(new CustomEvent('khalo:open-location-dropdown'));
    }
  };

  return (
    <div id="mobile-menu" className={`mobile-menu${isOpen ? '' : ' hidden-state'}`}>
      <div className="mobile-location-bar">
        <div className="mobile-location-info">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          Delivering to: <span className="location-name">{location || 'Select Area'}</span>
        </div>
      </div>

      <div className="mobile-nav-links">
        <NavLink
          to="/home"
          className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}
          onClick={onClose}
        >
          <span className="material-symbols-outlined mobile-nav-icon" aria-hidden="true">
            home
          </span>
          <span className="mobile-nav-text">Home</span>
        </NavLink>

        <NavLink
          to="/find-my-meal"
          className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}
          onClick={onClose}
        >
          <span className="material-symbols-outlined mobile-nav-icon" aria-hidden="true">
            auto_awesome
          </span>
          <span className="mobile-nav-text">Find My Meal</span>
        </NavLink>

        <NavLink
          to="/menu"
          className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}
          onClick={onClose}
        >
          <span className="material-symbols-outlined mobile-nav-icon" aria-hidden="true">
            restaurant_menu
          </span>
          <span className="mobile-nav-text">Menu</span>
        </NavLink>

        <NavLink
          to="/deals"
          className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}
          onClick={onClose}
        >
          <span className="material-symbols-outlined mobile-nav-icon" aria-hidden="true">
            local_offer
          </span>
          <span className="mobile-nav-text">Deals</span>
          <span className="badge-hot">Hot</span>
        </NavLink>

        <NavLink
          to="/favorites"
          className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}
          id="mobile-fav-link"
          onClick={onClose}
        >
          <span className="material-symbols-outlined mobile-nav-icon" aria-hidden="true">
            favorite
          </span>
          <span className="mobile-nav-text">Favorites</span>
          <span className="badge" id="mobile-fav-badge">
            {favoritesCount}
          </span>
        </NavLink>

        <NavLink
          to="/cart"
          className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}
          onClick={onClose}
        >
          <span className="material-symbols-outlined mobile-nav-icon" aria-hidden="true">
            shopping_cart
          </span>
          <span className="mobile-nav-text">My Cart</span>
        </NavLink>

        <button
          type="button"
          className="mobile-nav-link mobile-location-trigger"
          id="mobile-location-btn"
          style={{
            background: 'none',
            border: 'none',
            width: '100%',
            textAlign: 'left',
            cursor: 'pointer',
            fontFamily: 'inherit',
          }}
          onClick={handleOpenLocation}
        >
          <span className="material-symbols-outlined mobile-nav-icon" aria-hidden="true">
            near_me
          </span>
          <span className="mobile-nav-text">
            Delivery Area (<strong id="mobile-current-location-text">{location || 'Select Area'}</strong>)
          </span>
        </button>

        <NavLink
          to="/profile"
          className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}
          onClick={onClose}
        >
          <span className="material-symbols-outlined mobile-nav-icon" aria-hidden="true">
            person
          </span>
          <span className="mobile-nav-text">Profile &amp; Account</span>
        </NavLink>
      </div>
    </div>
  );
}
