import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import '../styles/pages/profile.css';
import { HOME_QUICK_VIEW_CATALOG, MENU_DISHES } from '../data/catalog';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { useLocationContext } from '../context/LocationContext';
import { useOrders } from '../context/OrderContext';
import { useToast } from '../context/ToastContext';
import { resolveAssetPath } from '../utils/assetPath';

const CATALOG_MAP = {
  ...HOME_QUICK_VIEW_CATALOG,
  ...Object.fromEntries(MENU_DISHES.map((d) => [d.id, d])),
};

const KARACHI_AREA_OPTIONS = [
  { value: 'Clifton Block 4', label: 'Clifton (Block 4)' },
  { value: 'Clifton Block 2', label: 'Clifton (Block 2)' },
  { value: 'DHA Phase 5', label: 'DHA (Phase 5 / Khayaban-e-Shahbaz)' },
  { value: 'DHA Phase 6', label: 'DHA (Phase 6 / Bukhari Commercial)' },
  { value: 'Gulshan-e-Iqbal Block 13D', label: 'Gulshan-e-Iqbal (Block 13D)' },
  { value: 'Gulshan-e-Iqbal Block 7', label: 'Gulshan-e-Iqbal (Block 7)' },
  { value: 'PECHS Block 2', label: 'PECHS (Block 2 / Tariq Road)' },
  { value: 'North Nazimabad', label: 'North Nazimabad' },
  { value: 'Bahadurabad', label: 'Bahadurabad' },
];

const PAST_ORDERS_HISTORY = [
  {
    id: 'past-1',
    name: 'Loaded Beef Burger & Animal Fries Mess',
    meta: 'October 11, 2026 • ₨ 1,840 • Cash on Delivery',
    dishIds: ['loaded-beef-burger', 'animal-fries-mess'],
  },
  {
    id: 'past-2',
    name: 'Chicken Karahi Desi Ghee & Roghani Naan (x4)',
    meta: 'October 06, 2026 • ₨ 2,750 • Card Paid',
    dishIds: ['chicken-karahi'],
  },
  {
    id: 'past-3',
    name: 'Seekh & Malai Platter with Puri Paratha',
    meta: 'September 28, 2026 • ₨ 2,100 • Card Paid',
    dishIds: ['seekh-malai-platter'],
  },
];

const HASH_TO_TAB = {
  orders: 'tab-orders',
  order: 'tab-orders',
  'live-order': 'tab-orders',
  tracking: 'tab-orders',
  'tab-orders': 'tab-orders',
  favorites: 'tab-favorites',
  favs: 'tab-favorites',
  saved: 'tab-favorites',
  'tab-favorites': 'tab-favorites',
  addresses: 'tab-addresses',
  address: 'tab-addresses',
  'tab-addresses': 'tab-addresses',
  security: 'tab-security',
  password: 'tab-security',
  'tab-security': 'tab-security',
  profile: 'tab-profile',
  details: 'tab-profile',
  'tab-profile': 'tab-profile',
};

function detectCurrentDevice(viewportWidth) {
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : '';
  let deviceName = 'Desktop PC';
  let browserName = 'Web Browser';
  let iconClass = 'fa-desktop';
  let isMobile = false;

  if (/android/i.test(ua)) {
    isMobile = true;
    iconClass = 'fa-mobile-screen';
    deviceName = /tablet|sm-t/i.test(ua) ? 'Android Tablet' : 'Android Smartphone';
  } else if (/iPad|iPhone|iPod/.test(ua)) {
    isMobile = true;
    iconClass = 'fa-mobile-screen';
    deviceName = /iPad/.test(ua) ? 'Apple iPad' : 'Apple iPhone';
  } else if (/Macintosh|Mac OS X/i.test(ua)) {
    iconClass = 'fa-laptop';
    deviceName = 'macOS Mac / MacBook';
  } else if (/Windows NT/i.test(ua)) {
    iconClass = 'fa-laptop';
    deviceName = 'Windows PC';
  } else if (/Linux/i.test(ua)) {
    iconClass = 'fa-laptop';
    deviceName = 'Linux PC';
  }

  if (!isMobile && viewportWidth <= 768) {
    isMobile = true;
    iconClass = 'fa-mobile-screen';
    if (deviceName === 'Desktop PC' || deviceName === 'Windows PC') {
      deviceName = 'Mobile Device';
    }
  }

  if (/Edg/i.test(ua)) {
    browserName = 'Microsoft Edge';
  } else if (/Chrome/i.test(ua) && !/Chromium|OPR|Edg/i.test(ua)) {
    browserName = isMobile ? 'Chrome Mobile' : 'Chrome Browser';
  } else if (/Safari/i.test(ua) && !/Chrome|Chromium|OPR/i.test(ua)) {
    browserName = isMobile ? 'Safari Mobile' : 'Safari Browser';
  } else if (/Firefox/i.test(ua)) {
    browserName = 'Firefox';
  } else if (/OPR|Opera/i.test(ua)) {
    browserName = 'Opera Browser';
  }

  return {
    iconClass,
    fullTitle: `${deviceName} — ${browserName}`,
  };
}

export default function ProfilePage() {
  const navigate = useNavigate();
  const routerLocation = useLocation();

  const { currentUser, users, updateProfile, logout } = useAuth();
  const { favorites, favoritesCount, removeFavorite } = useFavorites();
  const { addToCart } = useCart();
  const {
    location: selectedArea,
    savedAddresses,
    selectLocation,
    setManualAddress,
    addAddress,
    deleteAddress,
    setDefaultAddress,
  } = useLocationContext();
  const { activeOrders } = useOrders();
  const { showToast } = useToast();

  // Active Tab derived from URL hash
  const activeTab = useMemo(() => {
    const rawHash = routerLocation.hash ? routerLocation.hash.replace('#', '').toLowerCase() : '';
    return HASH_TO_TAB[rawHash] || 'tab-profile';
  }, [routerLocation.hash]);

  const handleSelectTab = (tabId) => {
    navigate(`/profile#${tabId}`, { replace: true });
  };

  // User profile form fields
  const [fullName, setFullName] = useState(currentUser?.fullName || 'Wasif');
  const [email, setEmail] = useState(currentUser?.email || 'wasif@example.com');
  const [phone, setPhone] = useState(currentUser?.phone || '+92 300 1234567');
  const [area, setArea] = useState(currentUser?.area || 'Clifton Block 4');
  const [street, setStreet] = useState(
    currentUser?.street || 'Apartment 4B, Ocean Heights, Block 4, Clifton, Karachi'
  );
  const [bio, setBio] = useState(
    currentUser?.bio ||
      'Karachi foodie craving genuine spicy Biryani & charcoal BBQ. Ring doorbell twice upon arrival.'
  );

  const fileInputRef = useRef(null);

  // Security password form
  const [secCurrentPass, setSecCurrentPass] = useState('');
  const [secNewPass, setSecNewPass] = useState('');
  const [secConfirmPass, setSecConfirmPass] = useState('');
  const [showPassMap, setShowPassMap] = useState({
    current: false,
    newPass: false,
    confirm: false,
  });

  // Modals
  const [isAddAddrOpen, setIsAddAddrOpen] = useState(false);
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  const [newAddrLabel, setNewAddrLabel] = useState('Home');
  const [newAddrRecipient, setNewAddrRecipient] = useState('');
  const [newAddrArea, setNewAddrArea] = useState('Clifton Block 4');
  const [newAddrStreet, setNewAddrStreet] = useState('');

  // Viewport width for active session detection
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsAddAddrOpen(false);
        setIsLogoutOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const deviceInfo = useMemo(() => detectCurrentDevice(viewportWidth), [viewportWidth]);

  const displayAvatar = currentUser?.avatar || '';
  const displayName = currentUser?.fullName || fullName || 'Wasif';
  const displayEmail = currentUser?.email || email || 'wasif@example.com';
  const displayPhone = currentUser?.phone || phone || '+92 300 1234567';
  const displayArea = currentUser?.area || area || 'Clifton Block 4';

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      area,
      street: street.trim(),
      bio: bio.trim(),
    });
    selectLocation(area);
    setManualAddress(street.trim());
    showToast({
      text: 'Your personal details have been saved successfully.',
      icon: 'check_circle',
      type: 'success',
    });
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast({
        text: 'Please select a valid image file (JPG, PNG, WebP).',
        icon: 'error',
        type: 'error',
      });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showToast({
        text: 'Please upload an image smaller than 5MB.',
        icon: 'error',
        type: 'error',
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = (evt) => {
      const base64Data = evt.target?.result;
      if (typeof base64Data === 'string') {
        updateProfile({ avatar: base64Data });
        showToast({
          text: 'Profile picture updated and synchronized with navbar.',
          icon: 'photo_camera',
          type: 'success',
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveAvatar = () => {
    updateProfile({ avatar: '' });
    if (fileInputRef.current) fileInputRef.current.value = '';
    showToast({ text: 'Profile picture reset to default icon.', icon: 'info', type: 'info' });
  };

  const handleAddFavToCart = (dish) => {
    addToCart({
      id: dish.id,
      title: dish.title,
      restaurant: dish.restaurant,
      price: dish.price,
      image: dish.image,
      quantity: 1,
    });
    showToast({ text: `${dish.title} added to cart!`, icon: 'shopping_bag', type: 'success' });
  };

  const handleReorderPast = (dishIds) => {
    dishIds.forEach((id) => {
      const dish = CATALOG_MAP[id];
      if (dish) {
        addToCart({
          id: dish.id,
          title: dish.title,
          restaurant: dish.restaurant,
          price: dish.price,
          image: dish.image,
          quantity: 1,
        });
      }
    });
    showToast({
      text: 'Past meal items added to your cart!',
      icon: 'shopping_bag',
      type: 'success',
    });
    navigate('/cart');
  };

  const handleAddAddressSubmit = (e) => {
    e.preventDefault();
    if (!newAddrRecipient.trim() || !newAddrStreet.trim()) return;
    addAddress({
      label: newAddrLabel,
      recipient: newAddrRecipient.trim(),
      area: newAddrArea,
      street: newAddrStreet.trim(),
      isDefault: savedAddresses.length === 0,
    });
    setNewAddrRecipient('');
    setNewAddrStreet('');
    setIsAddAddrOpen(false);
    showToast({ text: 'New delivery address saved!', icon: 'location_on', type: 'success' });
  };

  const handleUpdatePassword = (e) => {
    e.preventDefault();
    const matchedUser = users.find(
      (u) => u.email && displayEmail && u.email.toLowerCase() === displayEmail.toLowerCase()
    );
    const activePassword = matchedUser?.password || currentUser?.password || 'KhaLo123';

    if (secCurrentPass.trim() !== activePassword) {
      showToast({
        text: 'Current password is incorrect. Please enter your existing password.',
        icon: 'error',
        type: 'error',
      });
      return;
    }

    if (!secNewPass || secNewPass.length < 4) {
      showToast({
        text: 'New password must be at least 4 characters long.',
        icon: 'error',
        type: 'error',
      });
      return;
    }

    if (secNewPass !== secConfirmPass) {
      showToast({
        text: 'New password and confirm password do not match.',
        icon: 'error',
        type: 'error',
      });
      return;
    }

    updateProfile({ password: secNewPass });
    setSecCurrentPass('');
    setSecNewPass('');
    setSecConfirmPass('');
    showToast({
      text: 'Your password has been changed successfully.',
      icon: 'verified_user',
      type: 'success',
    });
  };

  const handleConfirmLogout = () => {
    logout();
    setIsLogoutOpen(false);
    showToast({ text: 'Signed out. Redirecting to login...', icon: 'logout', type: 'info' });
    navigate('/login');
  };

  const sessionLocationText = useMemo(() => {
    const clean = (selectedArea || displayArea || 'Karachi (Clifton)')
      .replace(/^Karachi\s*—\s*/i, '')
      .trim();
    return clean ? `${clean}, Karachi` : 'Karachi, Sindh';
  }, [selectedArea, displayArea]);

  return (
    <>
      <main className="account-portal-main">
        <div className="portal-container">
          {/* Breadcrumbs */}
          <nav className="portal-breadcrumb" aria-label="Breadcrumb">
            <Link to="/home">Home</Link>
            <span className="bc-sep">/</span>
            <span className="bc-active">My Account</span>
          </nav>

          {/* Account Hero Banner */}
          <section className="account-hero-banner">
            <div className="hero-banner-inner">
              <div className="user-avatar-area">
                <div className="user-avatar-circle">
                  {displayAvatar ? (
                    <img
                      src={displayAvatar}
                      alt="User Profile"
                      id="profileAvatarImage"
                      style={{ display: 'block' }}
                    />
                  ) : (
                    <div className="user-avatar-svg" id="profileAvatarSvg">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.8"
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              </div>

              <div className="user-hero-info">
                <div className="user-name-row">
                  <h1 className="user-display-title" id="userDisplayTitle">
                    {displayName}
                  </h1>
                  <span className="badge-tier">
                    <i className="fa-solid fa-star"></i> Foodie Tier
                  </span>
                </div>

                <div className="user-contact-pills">
                  <span className="contact-pill">
                    <i className="fa-regular fa-envelope"></i>{' '}
                    <span id="userPillEmail">{displayEmail}</span>
                  </span>
                  <span className="contact-pill">
                    <i className="fa-solid fa-phone"></i>{' '}
                    <span id="userPillPhone">{displayPhone}</span>
                  </span>
                  <span className="contact-pill">
                    <i className="fa-solid fa-location-dot"></i>{' '}
                    <span id="userPillArea">Karachi ({displayArea})</span>
                  </span>
                </div>
              </div>

              <div className="user-hero-stats">
                <div
                  className="stat-bubble"
                  id="heroFavBubble"
                  role="button"
                  tabIndex={0}
                  title="Click to view Favorites"
                  onClick={() => handleSelectTab('tab-favorites')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') handleSelectTab('tab-favorites');
                  }}
                >
                  <span className="stat-bubble-val" id="heroFavCount">
                    {favoritesCount}
                  </span>
                  <span className="stat-bubble-lbl">Favorites</span>
                </div>

                <div
                  className="stat-bubble"
                  id="heroOrderBubble"
                  role="button"
                  tabIndex={0}
                  title="Click to view Past Orders"
                  onClick={() => handleSelectTab('tab-orders')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') handleSelectTab('tab-orders');
                  }}
                >
                  <span className="stat-bubble-val" id="heroActiveOrderCount">
                    {PAST_ORDERS_HISTORY.length + activeOrders.length}
                  </span>
                  <span className="stat-bubble-lbl">Orders</span>
                </div>

                <button
                  type="button"
                  className="btn-hero-logout"
                  id="heroLogoutBtn"
                  title="Sign out of account"
                  onClick={() => setIsLogoutOpen(true)}
                >
                  <i className="fa-solid fa-arrow-right-from-bracket"></i>
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </section>

          {/* Horizontal Account Navigation Tabs */}
          <div className="account-nav-bar">
            <button
              type="button"
              className={`account-tab-btn${activeTab === 'tab-profile' ? ' active' : ''}`}
              onClick={() => handleSelectTab('tab-profile')}
            >
              <i className="fa-regular fa-user"></i>
              <span>Personal Details</span>
            </button>
            <button
              type="button"
              className={`account-tab-btn${activeTab === 'tab-favorites' ? ' active' : ''}`}
              onClick={() => handleSelectTab('tab-favorites')}
            >
              <i className="fa-solid fa-heart"></i>
              <span>My Favorite Dishes</span>
              <span className="tab-badge-fav" id="tabFavBadge">
                {favoritesCount}
              </span>
            </button>
            <button
              type="button"
              className={`account-tab-btn${activeTab === 'tab-orders' ? ' active' : ''}`}
              onClick={() => handleSelectTab('tab-orders')}
            >
              <i className="fa-solid fa-clock-rotate-left"></i>
              <span>Past Order History</span>
            </button>
            <button
              type="button"
              className={`account-tab-btn${activeTab === 'tab-addresses' ? ' active' : ''}`}
              onClick={() => handleSelectTab('tab-addresses')}
            >
              <i className="fa-solid fa-map-location-dot"></i>
              <span>Saved Addresses</span>
            </button>
            <button
              type="button"
              className={`account-tab-btn${activeTab === 'tab-security' ? ' active' : ''}`}
              onClick={() => handleSelectTab('tab-security')}
            >
              <i className="fa-solid fa-shield-halved"></i>
              <span>Security &amp; Password</span>
            </button>
          </div>

          {/* Tab Content Panes */}
          <div className="tab-content-wrapper">
            {/* TAB 1: PERSONAL DETAILS */}
            <section
              className={`portal-pane${activeTab === 'tab-profile' ? ' active' : ''}`}
              id="tab-profile"
            >
              <div className="pane-card">
                <div className="pane-card-header">
                  <div>
                    <h2 className="pane-card-title">Personal Information</h2>
                    <p className="pane-card-subtitle">
                      Manage your personal identification, phone number, and delivery profile.
                    </p>
                  </div>
                </div>

                <form id="profileDetailsForm" className="portal-form" onSubmit={handleSaveProfile}>
                  <div className="photo-upload-container">
                    <div className="photo-preview-wrap">
                      {displayAvatar ? (
                        <img
                          src={displayAvatar}
                          alt="Avatar Preview"
                          id="formAvatarPreview"
                          className="form-avatar-thumb"
                          style={{ display: 'block' }}
                        />
                      ) : (
                        <div className="form-avatar-svg" id="formAvatarSvg">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.8"
                              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                            />
                          </svg>
                        </div>
                      )}
                    </div>

                    <div className="photo-upload-actions">
                      <span className="photo-upload-title">Profile Photo</span>
                      <div className="upload-btn-group">
                        <label htmlFor="avatarUploadInput" className="btn-upload-file">
                          <i className="fa-solid fa-cloud-arrow-up"></i>
                          <span>Choose New Photo</span>
                        </label>
                        <input
                          ref={fileInputRef}
                          type="file"
                          id="avatarUploadInput"
                          accept="image/*"
                          className="sr-only"
                          onChange={handleAvatarUpload}
                        />
                        <button
                          type="button"
                          className="btn-avatar-remove"
                          id="btnRemoveAvatar"
                          title="Reset to default avatar"
                          onClick={handleRemoveAvatar}
                        >
                          <i className="fa-regular fa-trash-can"></i>
                          <span>Remove</span>
                        </button>
                      </div>
                      <p className="photo-upload-hint">
                        Upload a JPG, PNG or WebP image. It will appear on your profile and in the
                        navbar icon.
                      </p>
                    </div>
                  </div>

                  <div className="portal-grid">
                    <div className="form-field">
                      <label htmlFor="profName" className="field-label">
                        Full Name
                      </label>
                      <div className="field-input-wrap">
                        <i className="fa-regular fa-user field-icon"></i>
                        <input
                          type="text"
                          id="profName"
                          className="portal-input"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-field">
                      <label htmlFor="profEmail" className="field-label">
                        Email Address
                      </label>
                      <div className="field-input-wrap">
                        <i className="fa-regular fa-envelope field-icon"></i>
                        <input
                          type="email"
                          id="profEmail"
                          className="portal-input"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-field">
                      <label htmlFor="profPhone" className="field-label">
                        Mobile Number
                      </label>
                      <div className="field-input-wrap">
                        <i className="fa-solid fa-phone field-icon"></i>
                        <input
                          type="tel"
                          id="profPhone"
                          className="portal-input"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-field">
                      <label htmlFor="profArea" className="field-label">
                        Primary Karachi Delivery Area
                      </label>
                      <div className="field-input-wrap select-arrow">
                        <i className="fa-solid fa-location-dot field-icon"></i>
                        <select
                          id="profArea"
                          className="portal-input portal-select"
                          value={area}
                          onChange={(e) => setArea(e.target.value)}
                        >
                          {KARACHI_AREA_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="form-field full-row">
                      <label htmlFor="profStreet" className="field-label">
                        Complete Street Address / Apartment
                      </label>
                      <div className="field-input-wrap">
                        <i className="fa-solid fa-house field-icon"></i>
                        <input
                          type="text"
                          id="profStreet"
                          className="portal-input"
                          value={street}
                          onChange={(e) => setStreet(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="form-field full-row">
                      <label htmlFor="profBio" className="field-label">
                        Foodie Notes &amp; Rider Delivery Instructions
                      </label>
                      <div className="field-input-wrap">
                        <textarea
                          id="profBio"
                          className="portal-textarea"
                          rows="3"
                          placeholder="Add specific instructions for delivery rider..."
                          value={bio}
                          onChange={(e) => setBio(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-submit-row">
                    <button type="submit" className="btn-portal-primary" id="saveProfileBtn">
                      <i className="fa-solid fa-circle-check"></i>
                      <span>Save Changes</span>
                    </button>
                  </div>
                </form>
              </div>
            </section>

            {/* TAB 2: FAVORITE DISHES */}
            <section
              className={`portal-pane${activeTab === 'tab-favorites' ? ' active' : ''}`}
              id="tab-favorites"
            >
              <div className="pane-card">
                <div className="pane-card-header">
                  <div>
                    <h2 className="pane-card-title">Saved Favorite Dishes</h2>
                    <p className="pane-card-subtitle">
                      Your personally liked Karachi meals for instant 1-click reordering.
                    </p>
                  </div>
                  <Link to="/favorites" className="btn-portal-secondary">
                    <span>Open Full Favorites Page</span>
                    <i className="fa-solid fa-arrow-up-right-from-square"></i>
                  </Link>
                </div>

                {favorites.length === 0 ? (
                  <div className="portal-empty-state" id="portalFavEmptyState">
                    <div className="empty-icon-circle">
                      <i className="fa-regular fa-heart"></i>
                    </div>
                    <h3 className="empty-title">No Saved Dishes Yet</h3>
                    <p className="empty-desc">
                      Explore our delicious Karachi menu and click the heart icon on any dish to
                      save it here.
                    </p>
                    <Link to="/menu" className="btn-portal-primary" style={{ marginTop: '1rem' }}>
                      <i className="fa-solid fa-utensils"></i> Explore KhaLo Menu
                    </Link>
                  </div>
                ) : (
                  <div className="portal-fav-grid" id="portalFavDishesGrid">
                    {favorites.map((id) => {
                      const dish = CATALOG_MAP[id] || {
                        id,
                        title: id
                          .replace(/-/g, ' ')
                          .replace(/\b\w/g, (l) => l.toUpperCase()),
                        restaurant: 'KhaLo Express Kitchen',
                        price: 950,
                        image: 'assets/Special Shahi Dum Biryani.jpg',
                      };
                      return (
                        <div key={dish.id} className="fav-dish-card">
                          <div className="fav-dish-thumb">
                            <img
                              src={resolveAssetPath(dish.image)}
                              alt={dish.title}
                              onError={(e) => {
                                e.currentTarget.src = resolveAssetPath(
                                  'assets/Special Shahi Dum Biryani.jpg'
                                );
                              }}
                            />
                            <button
                              type="button"
                              className="fav-remove-btn"
                              title="Remove from favorites"
                              onClick={() => {
                                removeFavorite(dish.id);
                                showToast({
                                  text: `${dish.title} removed from favorites`,
                                  icon: 'heart_broken',
                                  type: 'info',
                                });
                              }}
                            >
                              <i className="fa-solid fa-heart"></i>
                            </button>
                          </div>
                          <div className="fav-dish-body">
                            <span className="fav-dish-rest">{dish.restaurant}</span>
                            <h4 className="fav-dish-name">{dish.title}</h4>
                            <div className="fav-dish-bottom">
                              <span className="fav-dish-price">
                                ₨ {(Number(dish.price) || 0).toLocaleString()}
                              </span>
                              <button
                                type="button"
                                className="btn-fav-add-cart"
                                onClick={() => handleAddFavToCart(dish)}
                              >
                                <i className="fa-solid fa-plus"></i> Add
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </section>

            {/* TAB 3: PAST ORDER HISTORY & LIVE ORDERS */}
            <section
              className={`portal-pane${activeTab === 'tab-orders' ? ' active' : ''}`}
              id="tab-orders"
            >
              {activeOrders.length > 0 && (
                <div className="pane-card" style={{ marginBottom: '1.5rem' }}>
                  <div className="pane-card-header">
                    <div>
                      <h2 className="pane-card-title">Live Active Orders</h2>
                      <p className="pane-card-subtitle">
                        Orders currently being prepared or dispatched to your Karachi address.
                      </p>
                    </div>
                  </div>
                  <div className="past-orders-list">
                    {activeOrders.map((order) => (
                      <div key={order.id} className="past-order-item">
                        <div className="past-order-meta">
                          <span className="badge-status-delivered">{order.statusText || 'Active'}</span>
                          <h4 className="past-item-name">
                            Order {order.id} • {(order.items || []).map((i) => i.title).join(', ')}
                          </h4>
                          <span className="past-item-date">
                            {order.createdAt || 'Today'} • ₨{' '}
                            {(Number(order.grandTotal) || 0).toLocaleString()} •{' '}
                            {order.location || displayArea}
                          </span>
                        </div>
                        <Link
                          to={`/cart?track=${encodeURIComponent(order.id)}`}
                          className="btn-reorder-link"
                        >
                          <i className="fa-solid fa-location-crosshairs"></i> Track Live
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="pane-card">
                <div className="pane-card-header">
                  <div>
                    <h2 className="pane-card-title">Past Order History</h2>
                    <p className="pane-card-subtitle">
                      Quickly reorder your previous favorite Karachi meals.
                    </p>
                  </div>
                </div>

                <div className="past-orders-list">
                  {PAST_ORDERS_HISTORY.map((past) => (
                    <div key={past.id} className="past-order-item">
                      <div className="past-order-meta">
                        <span className="badge-status-delivered">Delivered</span>
                        <h4 className="past-item-name">{past.name}</h4>
                        <span className="past-item-date">{past.meta}</span>
                      </div>
                      <button
                        type="button"
                        className="btn-reorder-link"
                        onClick={() => handleReorderPast(past.dishIds)}
                      >
                        <i className="fa-solid fa-rotate-right"></i> Reorder
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* TAB 4: SAVED ADDRESSES */}
            <section
              className={`portal-pane${activeTab === 'tab-addresses' ? ' active' : ''}`}
              id="tab-addresses"
            >
              <div className="pane-card">
                <div className="pane-card-header">
                  <div>
                    <h2 className="pane-card-title">Saved Delivery Addresses</h2>
                    <p className="pane-card-subtitle">
                      Manage where your KhaLo food boxes get dispatched.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn-portal-primary"
                    id="openAddAddressBtn"
                    onClick={() => setIsAddAddrOpen(true)}
                  >
                    <i className="fa-solid fa-plus"></i> Add Address
                  </button>
                </div>

                <div className="address-cards-grid" id="addressCardsGrid">
                  {savedAddresses.map((addr) => {
                    const labelLower = (addr.label || '').toLowerCase();
                    const tagClass =
                      labelLower === 'work' ? 'work' : labelLower === 'family' ? 'other' : '';
                    const iconClass =
                      labelLower === 'work'
                        ? 'fa-briefcase'
                        : labelLower === 'family'
                          ? 'fa-heart'
                          : 'fa-house';

                    return (
                      <div
                        key={addr.id}
                        className={`address-card${addr.isDefault ? ' is-default' : ''}`}
                      >
                        <div className="address-top">
                          <span className={`address-type-tag ${tagClass}`}>
                            <i className={`fa-solid ${iconClass}`}></i> {addr.label}{' '}
                            {addr.isDefault ? '(Primary)' : ''}
                          </span>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            {addr.isDefault ? (
                              <span className="address-pill-default">DEFAULT</span>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  className="btn-addr-del"
                                  title="Set as primary address"
                                  onClick={() => {
                                    setDefaultAddress(addr.id);
                                    if (addr.area) selectLocation(addr.area);
                                    showToast({
                                      text: `${addr.label} set as primary delivery address`,
                                      icon: 'check_circle',
                                      type: 'success',
                                    });
                                  }}
                                >
                                  <i className="fa-solid fa-check"></i>
                                </button>
                                <button
                                  type="button"
                                  className="btn-addr-del"
                                  title="Delete address"
                                  onClick={() => {
                                    deleteAddress(addr.id);
                                    showToast({
                                      text: 'The delivery address has been deleted.',
                                      icon: 'delete',
                                      type: 'info',
                                    });
                                  }}
                                >
                                  <i className="fa-regular fa-trash-can"></i>
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                        <h4 className="address-receiver">{addr.recipient}</h4>
                        <p className="address-line">{addr.street}</p>
                        <div className="address-footer-bar">
                          <span>
                            Hub: <strong>{addr.hub || 'Karachi Express Hub (20 min)'}</strong>
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* TAB 5: SECURITY & PASSWORD */}
            <section
              className={`portal-pane${activeTab === 'tab-security' ? ' active' : ''}`}
              id="tab-security"
            >
              <div className="pane-card">
                <div className="pane-card-header">
                  <div>
                    <h2 className="pane-card-title">Security &amp; Account Access</h2>
                    <p className="pane-card-subtitle">
                      Keep your account safe, change password, and view active sessions.
                    </p>
                  </div>
                </div>

                <form id="securityForm" className="portal-form" onSubmit={handleUpdatePassword}>
                  <div className="portal-grid">
                    <div className="form-field full-row">
                      <label htmlFor="secCurrentPass" className="field-label">
                        Current Password
                      </label>
                      <div className="field-input-wrap">
                        <i className="fa-solid fa-lock field-icon"></i>
                        <input
                          type={showPassMap.current ? 'text' : 'password'}
                          id="secCurrentPass"
                          className="portal-input"
                          placeholder="Enter current password (default: KhaLo123)"
                          value={secCurrentPass}
                          onChange={(e) => setSecCurrentPass(e.target.value)}
                          required
                        />
                        <button
                          type="button"
                          className="btn-toggle-eye"
                          aria-label="Toggle password visibility"
                          onClick={() =>
                            setShowPassMap((prev) => ({ ...prev, current: !prev.current }))
                          }
                        >
                          <i
                            className={`fa-regular ${
                              showPassMap.current ? 'fa-eye-slash' : 'fa-eye'
                            }`}
                          ></i>
                        </button>
                      </div>
                    </div>

                    <div className="form-field">
                      <label htmlFor="secNewPass" className="field-label">
                        New Password
                      </label>
                      <div className="field-input-wrap">
                        <i className="fa-solid fa-key field-icon"></i>
                        <input
                          type={showPassMap.newPass ? 'text' : 'password'}
                          id="secNewPass"
                          className="portal-input"
                          placeholder="e.g. khalo$$$1"
                          value={secNewPass}
                          onChange={(e) => setSecNewPass(e.target.value)}
                          required
                        />
                        <button
                          type="button"
                          className="btn-toggle-eye"
                          aria-label="Toggle password visibility"
                          onClick={() =>
                            setShowPassMap((prev) => ({ ...prev, newPass: !prev.newPass }))
                          }
                        >
                          <i
                            className={`fa-regular ${
                              showPassMap.newPass ? 'fa-eye-slash' : 'fa-eye'
                            }`}
                          ></i>
                        </button>
                      </div>
                    </div>

                    <div className="form-field">
                      <label htmlFor="secConfirmPass" className="field-label">
                        Confirm New Password
                      </label>
                      <div className="field-input-wrap">
                        <i className="fa-solid fa-key field-icon"></i>
                        <input
                          type={showPassMap.confirm ? 'text' : 'password'}
                          id="secConfirmPass"
                          className="portal-input"
                          placeholder="Repeat new password"
                          value={secConfirmPass}
                          onChange={(e) => setSecConfirmPass(e.target.value)}
                          required
                        />
                        <button
                          type="button"
                          className="btn-toggle-eye"
                          aria-label="Toggle password visibility"
                          onClick={() =>
                            setShowPassMap((prev) => ({ ...prev, confirm: !prev.confirm }))
                          }
                        >
                          <i
                            className={`fa-regular ${
                              showPassMap.confirm ? 'fa-eye-slash' : 'fa-eye'
                            }`}
                          ></i>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="form-submit-row">
                    <button type="submit" className="btn-portal-primary">
                      <i className="fa-solid fa-shield-check"></i>
                      <span>Update Password</span>
                    </button>
                  </div>
                </form>

                <div className="pref-separator"></div>

                <div className="pref-block">
                  <h3 className="pref-title">
                    <i className="fa-solid fa-shield-halved"></i> Active Karachi Device Sessions
                  </h3>
                  <p className="pane-card-subtitle" style={{ marginBottom: '1rem' }}>
                    Live authorized device connected to your KhaLo food delivery account.
                  </p>

                  <div className="sessions-card-list" id="activeSessionsList">
                    <div className="session-entry is-current">
                      <div
                        className="session-dev-icon"
                        style={{
                          color: 'var(--primary-container, #ff6b35)',
                          background: '#fff4ed',
                        }}
                      >
                        <i className={`fa-solid ${deviceInfo.iconClass}`}></i>
                      </div>
                      <div className="session-info">
                        <span
                          className="s-dev"
                          style={{ fontWeight: 700, color: 'var(--text-title, #1a1919)' }}
                        >
                          {deviceInfo.fullTitle} (Current Session)
                        </span>
                        <span
                          className="s-loc"
                          style={{
                            color: 'var(--text-muted, #594139)',
                            fontSize: '0.8rem',
                            marginTop: '3px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                          }}
                        >
                          <i
                            className="fa-solid fa-location-dot"
                            style={{
                              color: 'var(--primary-container, #ff6b35)',
                              fontSize: '0.75rem',
                            }}
                          ></i>
                          <span>{sessionLocationText} • Active right now</span>
                        </span>
                      </div>
                      <span
                        className="badge-this-device"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          fontWeight: 700,
                          background: '#dcfce7',
                          color: '#15803d',
                          padding: '0.3rem 0.75rem',
                          borderRadius: '9999px',
                        }}
                      >
                        <i className="fa-solid fa-circle-check"></i> This Device
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Add Address Modal */}
      {isAddAddrOpen && (
        <div
          className="portal-modal-backdrop is-open"
          id="addAddressModal"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsAddAddrOpen(false);
          }}
        >
          <div className="portal-modal-box address-modal-box">
            <div className="modal-top">
              <div className="modal-address-icon">
                <i className="fa-solid fa-location-dot"></i>
              </div>
              <div>
                <h3 className="modal-head">Add New Delivery Address</h3>
                <p className="modal-subhead">
                  Save a new dispatch location for Karachi food delivery.
                </p>
              </div>
            </div>

            <form id="newAddressForm" className="portal-form" onSubmit={handleAddAddressSubmit}>
              <div className="form-field">
                <label htmlFor="addrLabel" className="field-label">
                  Address Tag / Label
                </label>
                <div className="field-input-wrap select-arrow">
                  <select
                    id="addrLabel"
                    className="portal-input portal-select"
                    value={newAddrLabel}
                    onChange={(e) => setNewAddrLabel(e.target.value)}
                  >
                    <option value="Home">Home</option>
                    <option value="Work">Office / Work</option>
                    <option value="Family">Family / Relative</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="addrRecipient" className="field-label">
                  Recipient Name &amp; Phone
                </label>
                <input
                  type="text"
                  id="addrRecipient"
                  className="portal-input"
                  placeholder="e.g. Wasif — 0300 1234567"
                  value={newAddrRecipient}
                  onChange={(e) => setNewAddrRecipient(e.target.value)}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="addrArea" className="field-label">
                  Karachi Area / District
                </label>
                <div className="field-input-wrap select-arrow">
                  <select
                    id="addrArea"
                    className="portal-input portal-select"
                    value={newAddrArea}
                    onChange={(e) => setNewAddrArea(e.target.value)}
                  >
                    {KARACHI_AREA_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="addrStreet" className="field-label">
                  Complete Street Address / Apartment
                </label>
                <input
                  type="text"
                  id="addrStreet"
                  className="portal-input"
                  placeholder="e.g. Flat 302, Building A, Street 5"
                  value={newAddrStreet}
                  onChange={(e) => setNewAddrStreet(e.target.value)}
                  required
                />
              </div>

              <div className="modal-actions-row" style={{ marginTop: '1rem' }}>
                <button
                  type="button"
                  className="btn-cancel"
                  id="cancelAddAddressBtn"
                  onClick={() => setIsAddAddrOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-portal-primary">
                  Save Address
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Logout Confirmation Modal */}
      {isLogoutOpen && (
        <div
          className="portal-modal-backdrop is-open"
          id="portalLogoutModal"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsLogoutOpen(false);
          }}
        >
          <div className="portal-modal-box">
            <div className="modal-top">
              <div className="modal-danger-icon">
                <i className="fa-solid fa-arrow-right-from-bracket"></i>
              </div>
              <div>
                <h3 className="modal-head">Sign Out of KhaLo?</h3>
                <p className="modal-subhead">
                  You can log back in anytime with your email and password.
                </p>
              </div>
            </div>
            <div className="modal-actions-row">
              <button
                type="button"
                className="btn-cancel"
                id="cancelLogoutAction"
                onClick={() => setIsLogoutOpen(false)}
              >
                Stay Logged In
              </button>
              <button
                type="button"
                className="btn-danger-signout"
                id="confirmLogoutAction"
                onClick={handleConfirmLogout}
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
