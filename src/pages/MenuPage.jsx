import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { useModal } from '../context/ModalContext';
import { useToast } from '../context/ToastContext';
import { MENU_DISHES } from '../data/catalog';
import '../styles/pages/menu.css';
import { resolveAssetPath } from '../utils/assetPath';

const CATEGORIES = [
  { id: 'all', icon: 'restaurant', label: 'All Dishes' },
  { id: 'biryani', icon: 'rice_bowl', label: 'Biryani & Rice' },
  { id: 'karahi', icon: 'soup_kitchen', label: 'Karahi & Handi' },
  { id: 'bbq', icon: 'outdoor_grill', label: 'BBQ & Sizzlers' },
  { id: 'burgers', icon: 'lunch_dining', label: 'Burgers & Wraps' },
  { id: 'sides', icon: 'tapas', label: 'Fries & Starters' },
  { id: 'desserts', icon: 'cake', label: 'Desserts & Sweets' },
  { id: 'drinks', icon: 'local_bar', label: 'Drinks & Beverages' },
];

const CATEGORY_TITLES = {
  all: 'All Delicious Dishes',
  biryani: 'Aromatic Biryani & Rice',
  karahi: 'Sizzling Karahi & Handi',
  bbq: 'Smoked BBQ & Kebabs',
  burgers: 'Juicy Burgers & Sandwiches',
  sides: 'Crispy Fries & Starters',
  desserts: 'Mouthwatering Desserts & Sweets',
  drinks: 'Chilled Drinks & Refreshers',
};

function getDishRestaurant(dish) {
  switch (dish.category) {
    case 'biryani':
      return 'KhaLo Kitchen • Clifton';
    case 'karahi':
      return 'Hot N Spicy • Tariq Road';
    case 'bbq':
      return 'Kolachi BBQ Grill • Do Darya';
    case 'burgers':
      return 'Bun & Patty • DHA Phase 6';
    case 'sides':
      return 'Fries Point • Bahadurabad';
    case 'desserts':
      return 'Sweet Escape • SMCHS';
    case 'drinks':
      return 'KhaLo Beverage Bar • Clifton';
    default:
      return 'KhaLo Kitchen • Clifton';
  }
}

function getDishSingleBadge(dish) {
  switch (dish.id) {
    case 'shahi-dum-biryani':
      return { text: 'Bestseller', type: 'bolt', cls: 'dish-badge--bestseller' };
    case 'special-mutton-dum-biryani':
      return { text: "Chef's Choice", type: 'award', cls: 'dish-badge--chef' };
    case 'sindhi-spicy-biryani':
      return { text: 'Free Delivery', type: 'truck', cls: 'dish-badge--freedelivery' };
    case 'beef-nalli-biryani':
      return { text: 'Hot Deal', type: 'tag', cls: 'dish-badge--deal' };
    case 'desi-chicken-karahi':
      return { text: 'Bestseller', type: 'bolt', cls: 'dish-badge--bestseller' };
    case 'mutton-shinwari-karahi':
      return { text: 'Slow-cooked', type: 'flame', cls: 'dish-badge--default' };
    case 'white-chicken-handi':
      return { text: 'Free Delivery', type: 'truck', cls: 'dish-badge--freedelivery' };
    case 'paneer-reshmi-handi':
      return { text: "Chef's Choice", type: 'award', cls: 'dish-badge--chef' };
    case 'seekh-malai-platter':
      return { text: 'Charcoal Smoke', type: 'grill', cls: 'dish-badge--yellow' };
    case 'reshmi-malai-boti':
      return { text: 'Hot Deal', type: 'tag', cls: 'dish-badge--deal' };
    case 'beef-bihari-boti':
      return { text: 'Free Delivery', type: 'truck', cls: 'dish-badge--freedelivery' };
    case 'smashed-double-burger':
      return { text: 'Bestseller', type: 'bolt', cls: 'dish-badge--bestseller' };
    case 'loaded-beef-burger':
      return { text: 'Hot Deal', type: 'tag', cls: 'dish-badge--deal' };
    case 'crispy-zinger-crunch':
      return { text: 'Free Delivery', type: 'truck', cls: 'dish-badge--freedelivery' };
    case 'animal-fries-mess':
      return { text: 'Midnight Hit', type: 'moon', cls: 'dish-badge--green' };
    case 'peri-peri-crinkle-fries':
      return { text: 'Hot Deal', type: 'tag', cls: 'dish-badge--deal' };
    case 'garlic-butter-naan':
      return { text: 'Free Delivery', type: 'truck', cls: 'dish-badge--freedelivery' };
    case 'molten-lava-cake':
      return { text: 'Bestseller', type: 'bolt', cls: 'dish-badge--bestseller' };
    case 'shahi-gulab-jamun-sundae':
      return { text: 'Hot Deal', type: 'tag', cls: 'dish-badge--deal' };
    case 'zafrani-matka-kheer':
      return { text: "Chef's Choice", type: 'award', cls: 'dish-badge--chef' };
    case 'kulhad-sweet-lassi':
      return { text: 'Bestseller', type: 'bolt', cls: 'dish-badge--bestseller' };
    case 'chilled-mint-margarita':
      return { text: 'Free Delivery', type: 'truck', cls: 'dish-badge--freedelivery' };
    case 'chilled-cold-drink':
      return { text: 'Hot Deal', type: 'tag', cls: 'dish-badge--deal' };
    default:
      if (dish.isBestseller) return { text: 'Bestseller', type: 'bolt', cls: 'dish-badge--bestseller' };
      if (dish.originalPrice && dish.originalPrice > dish.price) {
        return { text: 'Hot Deal', type: 'tag', cls: 'dish-badge--deal' };
      }
      if (dish.isChefSpecial) return { text: "Chef's Choice", type: 'award', cls: 'dish-badge--chef' };
      return { text: 'Free Delivery', type: 'truck', cls: 'dish-badge--freedelivery' };
  }
}

function renderBadgeSvg(type) {
  switch (type) {
    case 'bolt':
      return (
        <svg className="badge-svg" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M11 21h-1l1-7H7.5c-.88 0-.33-.75-.31-.78C8.48 10.94 10.42 7.54 13 3h1l-1 7h3.5c.49 0 .56.33.47.51l-6 10.49z" />
        </svg>
      );
    case 'award':
      return (
        <svg className="badge-svg" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      );
    case 'flame':
      return (
        <svg className="badge-svg" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.61 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z" />
        </svg>
      );
    case 'grill':
      return (
        <svg className="badge-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M4 11a8 8 0 0016 0H4zm4 4v5m8-5v5m-4-5v3M8 6a2 2 0 012-2m4 0a2 2 0 012 2"
          />
        </svg>
      );
    case 'moon':
      return (
        <svg className="badge-svg" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.3 2a10 10 0 00-1.9 19.8 10 10 0 009.6-9.6A10 10 0 0112.3 2z" />
        </svg>
      );
    case 'tag':
      return (
        <svg className="badge-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M7 7h.01M7 3h5a1.99 1.99 0 011.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.99 1.99 0 013 12V7a4 4 0 014-4z"
          />
        </svg>
      );
    default:
      return (
        <svg className="badge-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="1" y="3" width="15" height="13" strokeWidth="2" rx="2" />
          <polygon points="16 8 20 8 23 11 23 16 16 16" strokeWidth="2" />
          <circle cx="5.5" cy="18.5" r="2.5" strokeWidth="2" />
          <circle cx="18.5" cy="18.5" r="2.5" strokeWidth="2" />
        </svg>
      );
  }
}

export default function MenuPage() {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { openModal } = useModal();
  const { showToast } = useToast();

  const [currentCategory, setCurrentCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentSort, setCurrentSort] = useState('recommended');
  const [showBackToTop, setShowBackToTop] = useState(false);

  const searchInputRef = useRef(null);

  useEffect(() => {
    document.title = 'KhaLo — Menu';
  }, []);

  useEffect(() => {
    function handleScroll() {
      setShowBackToTop(window.scrollY > 400);
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categoryCounts = useMemo(() => {
    const counts = { all: MENU_DISHES.length };
    MENU_DISHES.forEach((d) => {
      counts[d.category] = (counts[d.category] || 0) + 1;
    });
    return counts;
  }, []);

  const filteredDishes = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const list = MENU_DISHES.filter((dish) => {
      if (currentCategory !== 'all' && dish.category !== currentCategory) {
        return false;
      }
      if (q !== '') {
        const matchesTitle = dish.title.toLowerCase().includes(q);
        const matchesDesc = dish.description.toLowerCase().includes(q);
        const matchesCat = dish.category.toLowerCase().includes(q);
        if (!matchesTitle && !matchesDesc && !matchesCat) return false;
      }
      return true;
    });

    if (currentSort === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (currentSort === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (currentSort === 'rating') {
      return [...list].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    }
    if (currentSort === 'fastest') {
      return [...list].sort((a, b) => parseInt(a.prepTime, 10) - parseInt(b.prepTime, 10));
    }
    return list;
  }, [currentCategory, searchQuery, currentSort]);

  const handleToggleFav = (e, dish) => {
    e.stopPropagation();
    const btn = e.currentTarget;
    btn.classList.add('pop');
    setTimeout(() => btn.classList.remove('pop'), 400);

    const added = toggleFavorite(dish.id, {
      title: dish.title,
      price: dish.price,
      image: dish.image,
      restaurant: 'KhaLo Kitchen • Karachi',
      deliveryTime: dish.prepTime ? dish.prepTime.replace(/[^0-9-]/g, '') : '25-30',
      rating: dish.rating || 4.9,
      reviewsCount: dish.reviews || 500,
      badgeText: dish.isBestseller ? 'Bestseller' : 'Chef Special',
      badgeIcon: 'bolt',
      badgeClass: 'dish-badge--bestseller',
    });

    if (added) {
      showToast({
        type: 'favorite',
        title: dish.title,
        desc: 'Added to your favorites wishlist',
        icon: 'favorite',
      });
    } else {
      showToast({
        type: 'unfavorite',
        title: dish.title,
        desc: 'Dish removed from your saved favorites',
        icon: 'favorite_border',
      });
    }
  };

  const handleResetFilters = () => {
    setCurrentCategory('all');
    setSearchQuery('');
    setCurrentSort('recommended');
  };

  const heroFeaturedDish = MENU_DISHES.find((d) => d.id === 'special-mutton-dum-biryani');

  return (
    <>
      <main className="menu-main">
        {/* 1. AUTHENTIC MENU HERO SECTION */}
        <section className="menu-hero-section">
          <div className="hero-backdrop" aria-hidden="true"></div>
          <div className="container">
            <div className="menu-hero-grid">
              <div className="menu-hero-editorial">
                <div className="menu-hero-eyebrow">
                  <span className="menu-hero-eyebrow-rule" aria-hidden="true"></span>
                  <span>KhaLo Kitchens • Karachi Daily Menu</span>
                </div>

                <h1 className="menu-hero-heading">
                  Authentic Flavors, <span className="menu-heading-accent">Cooked Fresh to Order.</span>
                </h1>

                <p className="menu-hero-subtext">
                  From slow-simmered saffron Dum Biryanis and fragrant desi ghee karahis to charcoal-grilled skewers and
                  smash burgers — handcrafted with authentic Karachi spices and delivered steaming hot.
                </p>

                <div className="menu-hero-notes">
                  <div className="menu-note-item">
                    <svg className="menu-note-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Slow Dum Sealed</span>
                  </div>
                  <div className="menu-note-sep" aria-hidden="true">•</div>
                  <div className="menu-note-item">
                    <svg className="menu-note-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c-.83 0-1.5.67-1.5 1.5 0 .2.04.38.121.55l2.258.071z" />
                    </svg>
                    <span>Cooked Fresh to Order</span>
                  </div>
                  <div className="menu-note-sep" aria-hidden="true">•</div>
                  <div className="menu-note-item">
                    <svg className="menu-note-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span>25–35 Min Dispatch</span>
                  </div>
                  <div className="menu-note-sep" aria-hidden="true">•</div>
                  <div className="menu-note-item">
                    <svg className="menu-note-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <span>100% Halal Certified</span>
                  </div>
                </div>

                <div className="menu-hero-actions">
                  <a
                    href="#menu-catalog"
                    className="menu-hero-btn-primary"
                    id="hero-scroll-catalog-btn"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('menu-catalog')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    <span>Browse All Dishes</span>
                    <svg className="btn-arrow-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </a>
                  <Link to="/find-my-meal" className="menu-hero-btn-secondary">
                    <svg className="btn-sparkle-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2l2.4 5.6L20 10l-5.6 2.4L12 18l-2.4-5.6L4 10l5.6-2.4zM19 16l1.2 2.8L23 20l-2.8 1.2L19 24l-1.2-2.8L15 20l2.8-1.2z" />
                    </svg>
                    <span>Find My Meal</span>
                  </Link>
                </div>
              </div>

              <div className="menu-hero-showcase">
                <div className="menu-showcase-frame">
                  <div className="menu-showcase-backdrop" aria-hidden="true"></div>

                  <div className="menu-showcase-card">
                    <div className="menu-showcase-img-wrap">
                      <img
                        src={resolveAssetPath('Special Shahi Dum Biryani.jpg')}
                        alt="Special Shahi Mutton Dum Biryani cooked with saffron and aged basmati rice"
                        className="menu-showcase-img"
                        fetchPriority="high"
                      />
                      <div className="menu-showcase-badge">
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                        <span>CHEF&apos;S DAILY FEATURE</span>
                      </div>
                    </div>

                    <div className="menu-showcase-body">
                      <div className="menu-showcase-tag">Signature Handi Dum</div>
                      <h2 className="menu-showcase-title">Special Mutton Dum Biryani</h2>
                      <p className="menu-showcase-desc">
                        Overnight spiced cuts layered with aromatic saffron basmati rice, fried shallots, and desi ghee.
                      </p>

                      <div className="menu-showcase-footer">
                        <div className="menu-showcase-price">
                          <div className="menu-showcase-price-row">
                            <span className="menu-showcase-now">Rs. 790</span>
                            <span className="menu-showcase-was">Rs. 950</span>
                          </div>
                          <span className="menu-showcase-save">Save Rs. 160 Today</span>
                        </div>

                        <button
                          type="button"
                          className="btn-add btn-add-dish menu-showcase-order-btn"
                          aria-label="Add Special Mutton Dum Biryani to cart"
                          onClick={() => heroFeaturedDish && openModal(heroFeaturedDish)}
                        >
                          <span>Add to Cart</span>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" style={{ width: '15px', height: '15px' }}>
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. STICKY CONTROLS & FILTER TOOLBAR */}
        <section className="menu-controls-wrapper" id="menu-catalog">
          <div className="container">
            <div className="menu-controls-row">
              <div className="menu-search-box">
                <span className="material-symbols-outlined menu-search-icon" aria-hidden="true">
                  search
                </span>
                <input
                  ref={searchInputRef}
                  type="search"
                  id="menu-search-input"
                  className="menu-search-input"
                  placeholder="Search dishes, biryani, karahi, burgers, desserts..."
                  autoComplete="off"
                  aria-label="Search dishes on the menu"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button
                  type="button"
                  id="menu-search-clear"
                  className={`menu-search-clear${searchQuery.trim().length > 0 ? ' is-visible' : ''}`}
                  aria-label="Clear search"
                  title="Clear search"
                  onClick={() => {
                    setSearchQuery('');
                    searchInputRef.current?.focus();
                  }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
                    close
                  </span>
                </button>
              </div>

              <div className="menu-toolbar-actions">
                <div className="menu-sort-select-wrap">
                  <select
                    id="menu-sort-select"
                    className="menu-sort-select"
                    aria-label="Sort dishes"
                    value={currentSort}
                    onChange={(e) => setCurrentSort(e.target.value)}
                  >
                    <option value="recommended">Featured / Recommended</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Highest Customer Rating</option>
                    <option value="fastest">Fastest Preparation Time</option>
                  </select>
                  <span className="material-symbols-outlined select-chevron" aria-hidden="true">
                    expand_more
                  </span>
                </div>
              </div>
            </div>

            <nav className="category-pills-bar" aria-label="Food Categories">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`category-pill${currentCategory === cat.id ? ' active' : ''}`}
                  data-category={cat.id}
                  onClick={(e) => {
                    setCurrentCategory(cat.id);
                    e.currentTarget.scrollIntoView({
                      behavior: 'smooth',
                      inline: 'center',
                      block: 'nearest',
                    });
                  }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '17px' }}>
                    {cat.icon}
                  </span>
                  <span>{cat.label}</span>
                  <span className="category-pill-count">{categoryCounts[cat.id] || 0}</span>
                </button>
              ))}
            </nav>
          </div>
        </section>

        {/* 3. DISHES CATALOG GRID */}
        <section className="menu-catalog-section">
          <div className="container">
            <div className="menu-status-bar">
              <div className="menu-status-left">
                <h2 className="menu-status-title" id="menu-status-title">
                  {searchQuery
                    ? `Search Results for "${searchQuery}"`
                    : CATEGORY_TITLES[currentCategory] || 'Menu Dishes'}
                </h2>
                <span className="menu-status-badge" id="menu-status-count">
                  {filteredDishes.length} {filteredDishes.length === 1 ? 'Dish' : 'Dishes'} Available
                </span>
              </div>
            </div>

            <div className="dish-grid menu-grid" id="menu-grid" role="region" aria-live="polite">
              {filteredDishes.length === 0 ? (
                <div className="menu-empty-state">
                  <div className="empty-state-icon">
                    <span className="material-symbols-outlined">restaurant</span>
                  </div>
                  <h3 className="empty-state-title">No Dishes Found</h3>
                  <p className="empty-state-desc">
                    We couldn&apos;t find any dishes matching your craving or search query. Try searching for
                    &quot;Biryani&quot; or &quot;Burger&quot;.
                  </p>
                  <button
                    type="button"
                    className="empty-state-reset-btn"
                    id="empty-state-reset-btn"
                    onClick={handleResetFilters}
                  >
                    <span className="material-symbols-outlined">refresh</span>
                    <span>Reset All Filters</span>
                  </button>
                </div>
              ) : (
                filteredDishes.map((dish) => {
                  const fav = isFavorite(dish.id);
                  const badge = getDishSingleBadge(dish);
                  const restaurant = getDishRestaurant(dish);

                  return (
                    <article className="dish-card" key={dish.id} data-dish-id={dish.id}>
                      <div
                        className="dish-img-wrap btn-open-modal"
                        style={{ cursor: 'pointer' }}
                        title={`Tap to view details & options for ${dish.title}`}
                        onClick={() => openModal(dish)}
                      >
                        <img src={dish.image} alt={dish.title} className="dish-img" loading="lazy" />
                        <button
                          className={`fav-toggle${fav ? ' is-active' : ''}`}
                          aria-label="Save to favorites"
                          type="button"
                          data-dish-id={dish.id}
                          onClick={(e) => handleToggleFav(e, dish)}
                        >
                          <svg className="icon-fav" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                            />
                          </svg>
                        </button>
                        <span className={`dish-badge ${badge.cls}`}>
                          {renderBadgeSvg(badge.type)}
                          <span>{badge.text}</span>
                        </span>
                      </div>

                      <div className="dish-body">
                        <div className="dish-info">
                          <h3
                            className="dish-name btn-open-modal"
                            title={dish.title}
                            style={{ cursor: 'pointer' }}
                            onClick={() => openModal(dish)}
                          >
                            {dish.title}
                          </h3>
                          <p className="dish-restaurant">{restaurant}</p>
                        </div>

                        <div className="dish-footer">
                          <div className="dish-meta">
                            <span className="dish-time">
                              <svg className="dish-time-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <circle cx="12" cy="12" r="9" strokeWidth="2" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 7v5l3 3" />
                              </svg>
                              <span>{dish.prepTime}</span>
                            </span>
                            <span className="dish-price">Rs. {dish.price.toLocaleString()}</span>
                          </div>

                          <button
                            className="btn-add btn-add-dish"
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              openModal(dish);
                            }}
                          >
                            <span>Add to Cart</span>
                            <span className="btn-icon-holder">
                              <svg className="btn-cart-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="2"
                                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                                />
                              </svg>
                            </span>
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          </div>
        </section>
      </main>

      <button
        type="button"
        className={`back-to-top${showBackToTop ? ' is-visible' : ''}`}
        id="back-to-top"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <span className="material-symbols-outlined">arrow_upward</span>
      </button>
    </>
  );
}
