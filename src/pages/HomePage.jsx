import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { useModal } from '../context/ModalContext';
import { useOrders } from '../context/OrderContext';
import { useToast } from '../context/ToastContext';
import { HOME_QUICK_VIEW_CATALOG } from '../data/catalog';
import { resolveAssetPath } from '../utils/assetPath';

const MOOD_OPTIONS = [
  { id: 'comfort', icon: 'lunch_dining', name: 'Comfort Food', desc: 'Burgers & Fries' },
  { id: 'fast', icon: 'local_pizza', name: 'Fast & Easy', desc: 'Quick 20-min bites' },
  { id: 'spicy', icon: 'whatshot', name: 'Spicy', desc: 'Masaledar hits' },
  { id: 'desi', icon: 'soup_kitchen', name: 'Desi', desc: 'Handi, Karahi & Rice' },
  { id: 'light', icon: 'eco', name: 'Light & Fresh', desc: 'Salads & Bowls' },
  { id: 'sweet', icon: 'cake', name: 'Something Sweet', desc: 'Mithai & Desserts' },
];

const POPULAR_DISHES = [
  {
    id: 'shahi-dum-biryani-sp',
    title: 'Special Shahi Dum Biryani',
    restaurant: 'KhaLo Kitchen • Clifton',
    rating: '4.9',
    reviews: '(420+ reviews)',
    time: '25-35 mins',
    price: 899,
    image: resolveAssetPath('Special Shahi Dum Biryani.jpg'),
    badgeClass: 'dish-badge--bestseller',
    badgeText: 'Bestseller',
    badgeIcon: 'bolt',
  },
  {
    id: 'chicken-karahi',
    title: 'Chicken Karahi',
    restaurant: 'Hot N Spicy • Tariq Road',
    rating: '4.2',
    reviews: '(310+ reviews)',
    time: '30-40 mins',
    price: 1150,
    image: resolveAssetPath('Chicken Karahi.jpg'),
    badgeClass: 'dish-badge--default',
    badgeText: 'Slow-cooked',
    badgeIcon: 'flame',
  },
  {
    id: 'seekh-malai-platter',
    title: 'Seekh & Malai Platter',
    restaurant: 'Kolachi BBQ Grill • Do Darya',
    rating: '4.9',
    reviews: '(580+ reviews)',
    time: '35-45 mins',
    price: 1450,
    image: resolveAssetPath('Seekh & Malai Platter.jpg'),
    badgeClass: 'dish-badge--yellow',
    badgeText: 'Charcoal Smoke',
    badgeIcon: 'grill',
  },
  {
    id: 'smashed-double-burger',
    title: 'Smashed Double Burger',
    restaurant: 'Bun & Patty • DHA Phase 6',
    rating: '4.7',
    reviews: '(240+ reviews)',
    time: '20-30 mins',
    price: 780,
    image: resolveAssetPath('Smashed Double Burger.jpg'),
    badgeClass: 'dish-badge--green',
    badgeText: 'Free Delivery',
    badgeIcon: 'truck',
  },
];

const MIDNIGHT_DISHES = [
  {
    id: 'loaded-beef-burger',
    title: 'Loaded Beef Burger',
    alt: 'Loaded Burger',
    meta: 'Burger Lab • 15 mins',
    price: 850,
    image: resolveAssetPath('Loaded Beef Burger.jpg'),
  },
  {
    id: 'animal-fries-mess',
    title: 'Animal Fries Mess',
    alt: 'Animal Fries',
    meta: 'Fries Point • 20 mins',
    price: 600,
    image: resolveAssetPath('Animal Fries Mess.jpg'),
  },
  {
    id: 'molten-lava-cake',
    title: 'Molten Lava Cake',
    alt: 'Chocolate Lava Cake',
    meta: 'Dessert Dir. • 10 mins',
    price: 550,
    image: resolveAssetPath('Molten Lava Cake.jpg'),
  },
];

function renderBadgeSvg(type) {
  switch (type) {
    case 'bolt':
      return (
        <svg className="badge-svg" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M11 21h-1l1-7H7.5c-.88 0-.33-.75-.31-.78C8.48 10.94 10.42 7.54 13 3h1l-1 7h3.5c.49 0 .56.33.47.51l-6 10.49z" />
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

export default function HomePage() {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { openModal } = useModal();
  const { activeOrder } = useOrders();
  const { showToast } = useToast();

  const [activeMood, setActiveMood] = useState('desi');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState({ type: '', text: '' });
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());

  const mainRef = useRef(null);
  const newsletterRef = useRef(null);

  useEffect(() => {
    document.title = 'KhaLo — Aaj Kya Khaana Hai?';
  }, []);

  // Deep link /home#popular
  useEffect(() => {
    if (hash === '#popular') {
      const el = document.getElementById('popular');
      if (el) {
        const t = setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 80);
        return () => clearTimeout(t);
      }
    }
  }, [hash]);

  // Back to Top listener
  useEffect(() => {
    function handleScroll() {
      setShowBackToTop(window.scrollY > 600);
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Animated stats counter & scroll reveal IntersectionObserver
  useEffect(() => {
    const root = mainRef.current;
    if (!root || !('IntersectionObserver' in window)) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rafIds = [];

    function countUp(element) {
      const targetValue = parseInt(element.dataset.count, 10);
      const suffix = element.dataset.suffix || '';
      if (Number.isNaN(targetValue) || prefersReducedMotion) return;

      const animationDuration = 1400;
      const startTime = performance.now();

      function updateFrame(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / animationDuration, 1);
        const easeOutProgress = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.round(targetValue * easeOutProgress);

        element.textContent = currentValue.toLocaleString('en-US') + suffix;
        if (progress < 1) {
          const id = requestAnimationFrame(updateFrame);
          rafIds.push(id);
        }
      }

      const id = requestAnimationFrame(updateFrame);
      rafIds.push(id);
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const targetElement = entry.target;

          if (targetElement.classList.contains('stat-value')) {
            countUp(targetElement);
          } else {
            targetElement.classList.add('is-visible');
          }
          obs.unobserve(targetElement);
        });
      },
      { root: null, rootMargin: '0px 0px -40px 0px', threshold: 0.12 }
    );

    root.querySelectorAll('.stat-value').forEach((el) => observer.observe(el));

    if (!prefersReducedMotion) {
      const animatedSelectors = [
        '.section-header',
        '.mood-pill',
        '.dish-card',
        '.how-card',
        '.decision-card',
        '.midnight-header',
        '.midnight-card',
        '.deal-card',
        '.review-card',
        '.cta-card',
      ];
      const staggeredCardClasses = [
        'mood-pill',
        'dish-card',
        'how-card',
        'midnight-card',
        'deal-card',
        'review-card',
      ];

      root.querySelectorAll(animatedSelectors.join(', ')).forEach((element) => {
        element.classList.add('animate-on-scroll');
        const isStaggered = staggeredCardClasses.some((cls) => element.classList.contains(cls));
        if (isStaggered && element.parentElement) {
          const siblings = Array.from(element.parentElement.children);
          const idx = siblings.indexOf(element);
          element.style.transitionDelay = `${(idx % 6) * 80}ms`;
        }
        observer.observe(element);
      });
    }

    return () => {
      observer.disconnect();
      rafIds.forEach((id) => cancelAnimationFrame(id));
    };
  }, []);

  const handleToggleFavorite = (e, dish) => {
    e.preventDefault();
    e.stopPropagation();

    const btn = e.currentTarget;
    btn.classList.remove('pop');
    void btn.offsetWidth;
    btn.classList.add('pop');

    const added = toggleFavorite(dish.id, {
      title: dish.title,
      price: dish.price,
      image: dish.image,
      restaurant: dish.restaurant || dish.meta || 'KhaLo Kitchen • Karachi',
      deliveryTime: '25-35',
      rating: 4.9,
      reviewsCount: 420,
      badgeText: dish.badgeText || 'Bestseller',
      badgeIcon: 'bolt',
      badgeClass: dish.badgeClass || 'dish-badge--bestseller',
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

  const handleOpenQuickView = (e, dishId) => {
    e.preventDefault();
    e.stopPropagation();
    const product = HOME_QUICK_VIEW_CATALOG[dishId];
    if (product) {
      openModal(product);
    }
  };

  const handleDealClick = (dealTitle) => {
    showToast(`${dealTitle} — applied!`, 'local_offer');
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const emailVal = newsletterEmail.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!emailPattern.test(emailVal)) {
      setNewsletterStatus({
        type: 'error',
        text: 'Please enter a valid email address.',
      });
      newsletterRef.current?.focus();
      return;
    }

    setNewsletterStatus({
      type: 'success',
      text: "Shukriya! You're on the list — deals coming your way",
    });
    setNewsletterEmail('');
  };

  const handleStoreClick = (e) => {
    e.preventDefault();
    showToast({
      type: 'info',
      title: 'KhaLo Mobile App',
      desc: 'Our official iOS & Android apps will launch very soon across Karachi!',
      icon: 'smartphone',
    });
  };

  // Active order ETA calculation
  const showOrderBanner = Boolean(activeOrder && activeOrder.id && activeOrder.step < 4);

  useEffect(() => {
    if (!showOrderBanner || !activeOrder?.placedAt) return;
    const intervalId = setInterval(() => {
      setNowMs(Date.now());
    }, 15000);
    return () => clearInterval(intervalId);
  }, [showOrderBanner, activeOrder?.placedAt]);

  let orderEtaDisplay = activeOrder?.eta || '25–35 mins';
  if (showOrderBanner && activeOrder.placedAt) {
    const elapsedSec = Math.floor((nowMs - activeOrder.placedAt) / 1000);
    const totalDuration = activeOrder.durationSec || 1800;
    const remainingSec = Math.max(0, totalDuration - elapsedSec);
    const remainingMins = Math.floor(remainingSec / 60);
    orderEtaDisplay = remainingSec > 0 ? `~${remainingMins + 1} mins` : 'Delivered';
  }

  return (
    <>
      <main className="home-main" ref={mainRef}>
        {/* ACTIVE LIVE ORDER BANNER */}
        <div
          id="home-active-order-banner"
          className="home-order-banner"
          style={{ display: showOrderBanner ? 'block' : 'none' }}
        >
          <div className="container">
            <div className="home-order-banner-inner">
              <div className="home-order-banner-left">
                <span className="order-pulse-dot" aria-hidden="true"></span>
                <span className="material-symbols-outlined home-order-icon" aria-hidden="true">
                  delivery_dining
                </span>
                <div className="home-order-info">
                  <span className="home-order-tag">LIVE ORDER</span>
                  <strong id="home-order-id-label">
                    {activeOrder?.id ? `Order ${activeOrder.id}` : '#KL-00000'}
                  </strong>
                  <span className="home-order-sep">•</span>
                  <span id="home-order-status-label" className="home-order-status">
                    {activeOrder?.statusText || 'Kitchen Preparing'}
                  </span>
                  <span className="home-order-sep">•</span>
                  <span id="home-order-eta-label" className="home-order-eta">
                    ETA {orderEtaDisplay}
                  </span>
                </div>
              </div>
              <Link to="/cart#track" className="home-order-track-btn" id="home-order-track-btn">
                <span>Track Live Order</span>
                <span className="material-symbols-outlined" style={{ fontSize: '1.1rem' }}>
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* SECTION: HERO */}
        <section className="hero-section" id="hero">
          <div className="hero-backdrop" aria-hidden="true"></div>
          <div className="container">
            <div className="hero-grid">
              <div className="hero-content">
                <p className="hero-eyebrow">
                  <span className="hero-eyebrow-rule" aria-hidden="true"></span>
                  Welcome to KhaLo
                </p>
                <h1 className="hero-heading">
                  Good Food. <span className="hero-heading-accent">Great Mood.</span>
                </h1>
                <p className="hero-subtext">
                  Freshly prepared meals, made for every craving matched to your mood, budget and time in seconds.
                </p>
                <div className="hero-actions">
                  <a
                    href="#popular"
                    className="btn-primary hero-btn"
                    id="hero-explore-btn"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('popular')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    <span>Explore Menu</span>
                    <span className="material-symbols-outlined btn-icon" aria-hidden="true">
                      arrow_forward
                    </span>
                  </a>
                  <Link to="/find-my-meal" className="btn-secondary hero-btn" id="hero-findmeal-btn">
                    <span className="material-symbols-outlined btn-icon" aria-hidden="true">
                      auto_awesome
                    </span>
                    <span>Find My Meal</span>
                  </Link>
                </div>
              </div>

              <div className="hero-visual">
                <div className="hero-visual-frame" aria-hidden="true"></div>

                <div className="hero-spotlight-card">
                  <div className="hero-spotlight-img-wrap">
                    <img
                      src={resolveAssetPath('Shahi Dum Biryani.jpg')}
                      alt="KhaLo Shahi Dum Biryani"
                      className="hero-spotlight-img"
                      fetchPriority="high"
                    />
                    <div className="hero-spotlight-badge">
                      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                      <span>CROWN JEWEL</span>
                    </div>
                  </div>

                  <div className="hero-spotlight-body">
                    <div className="hero-spotlight-tag">Chef&apos;s Signature Dum Handi</div>
                    <h2 className="hero-spotlight-title">KhaLo Shahi Dum Biryani</h2>
                    <p className="hero-spotlight-desc">
                      Slow-sealed chicken handi layered with aged saffron basmati rice, natural kewra water, and pure
                      country desi ghee.
                    </p>

                    <div className="hero-spotlight-footer">
                      <div className="hero-spotlight-price">
                        <div className="hero-spotlight-price-row">
                          <span className="hero-spotlight-now">Rs. 890</span>
                          <span className="hero-spotlight-was">Rs. 1,150</span>
                        </div>
                        <span className="hero-spotlight-save">Fresh Clay Handi Included</span>
                      </div>

                      <button
                        type="button"
                        className="btn-add hero-spotlight-btn"
                        aria-label="Add KhaLo Shahi Dum Biryani to cart"
                        onClick={(e) => handleOpenQuickView(e, 'shahi-dum-biryani')}
                      >
                        <span>Add to Cart</span>
                        <svg
                          className="btn-cart-svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          aria-hidden="true"
                          style={{ width: '16px', height: '16px' }}
                        >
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
        </section>

        {/* SECTION: TRUST STRIP */}
        <section className="stats-strip" aria-label="KhaLo in numbers">
          <div className="container">
            <ul className="stats-grid">
              <li className="stat-item">
                <span className="material-symbols-outlined stat-icon">storefront</span>
                <div>
                  <strong className="stat-value" data-count="1200" data-suffix="+">
                    1,200+
                  </strong>
                  <span className="stat-label">Partner kitchens</span>
                </div>
              </li>
              <li className="stat-item">
                <span className="material-symbols-outlined stat-icon">sentiment_very_satisfied</span>
                <div>
                  <strong className="stat-value" data-count="15" data-suffix="K+">
                    15K+
                  </strong>
                  <span className="stat-label">Happy foodies</span>
                </div>
              </li>
              <li className="stat-item">
                <span className="material-symbols-outlined stat-icon">timer</span>
                <div>
                  <strong className="stat-value" data-count="32" data-suffix="s">
                    32s
                  </strong>
                  <span className="stat-label">Avg. decision time</span>
                </div>
              </li>
              <li className="stat-item">
                <span className="material-symbols-outlined stat-icon">location_city</span>
                <div>
                  <strong className="stat-value" data-count="1" data-suffix="">
                    1
                  </strong>
                  <span className="stat-label">Cities &amp; growing</span>
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* SECTION: MOOD SELECTOR */}
        <section className="mood-section" id="mood">
          <div className="container">
            <div className="section-header">
              <div className="section-heading">
                <h2 className="section-title">What&apos;s your mood?</h2>
                <p className="section-sub">Pick how you&apos;re feeling and jump straight to dishes.</p>
              </div>
            </div>
            <div className="mood-grid" id="mood-selector">
              {MOOD_OPTIONS.map((mood) => {
                const isActive = activeMood === mood.id;
                return (
                  <button
                    key={mood.id}
                    className={`mood-pill${isActive ? ' mood-pill--active' : ''}`}
                    data-mood={mood.id}
                    type="button"
                    id={`mood-${mood.id}`}
                    aria-pressed={isActive}
                    onClick={() => setActiveMood(mood.id)}
                  >
                    <span className="mood-icon-wrap" aria-hidden="true">
                      <span className="material-symbols-outlined mood-icon">{mood.icon}</span>
                    </span>
                    <span className={`mood-name${isActive ? ' mood-name--active' : ''}`}>{mood.name}</span>
                    <span className={`mood-desc${isActive ? ' mood-desc--active' : ''}`}>{mood.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION: POPULAR NEAR YOU */}
        <section className="popular-section" id="popular">
          <div className="container">
            <div className="section-header">
              <div className="section-heading">
                <h2 className="section-title">Popular near you</h2>
                <p className="section-sub">Good food people are ordering around Karachi.</p>
              </div>
              <Link to="/menu" className="section-link" id="popular-view-all">
                <span>View all</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>

            <div className="dish-grid">
              {POPULAR_DISHES.map((dish) => {
                const fav = isFavorite(dish.id);
                return (
                  <article className="dish-card" key={dish.id} data-dish-id={dish.id}>
                    <div className="dish-img-wrap">
                      <img src={dish.image} alt={dish.title} className="dish-img" loading="lazy" />
                      <button
                        className={`fav-toggle${fav ? ' is-active' : ''}`}
                        aria-label="Save to favorites"
                        aria-pressed={fav}
                        type="button"
                        data-dish-id={dish.id}
                        onClick={(e) => handleToggleFavorite(e, dish)}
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
                      <span className={`dish-badge ${dish.badgeClass}`}>
                        {renderBadgeSvg(dish.badgeIcon)}
                        <span>{dish.badgeText}</span>
                      </span>
                    </div>
                    <div className="dish-body">
                      <div className="dish-info">
                        <h3 className="dish-name" title={dish.title}>
                          {dish.title}
                        </h3>
                        <p className="dish-restaurant">{dish.restaurant}</p>
                      </div>
                      <div className="dish-footer">
                        <div className="dish-meta">
                          <span className="dish-time">
                            <svg className="dish-time-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                              <circle cx="12" cy="12" r="9" strokeWidth="2" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 7v5l3 3" />
                            </svg>
                            <span>{dish.time}</span>
                          </span>
                          <span className="dish-price">Rs. {dish.price.toLocaleString()}</span>
                        </div>
                        <button
                          className="btn-add"
                          type="button"
                          onClick={(e) => handleOpenQuickView(e, dish.id)}
                        >
                          <span>Add to Cart</span>
                          <svg className="btn-cart-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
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
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION: HOW IT WORKS */}
        <section className="how-section" id="how-it-works">
          <div className="container">
            <div className="section-header section-header--center">
              <div className="section-heading">
                <h2 className="section-title">How KhaLo works</h2>
                <p className="section-sub">From &quot;kya khaun?&quot; to &quot;khana aa gaya!&quot; in three easy steps.</p>
              </div>
            </div>
            <ol className="how-grid">
              <li className="how-card">
                <span className="how-step">01</span>
                <span className="how-icon how-icon--orange">
                  <span className="material-symbols-outlined">mood</span>
                </span>
                <h3 className="how-title">Share your mood</h3>
                <p className="how-desc">Spicy, sweet ya light? Tell us how you feel, your budget and how hungry you are.</p>
              </li>
              <li className="how-card">
                <span className="how-step">02</span>
                <span className="how-icon how-icon--yellow">
                  <span className="material-symbols-outlined">auto_awesome</span>
                </span>
                <h3 className="how-title">Get smart picks</h3>
                <p className="how-desc">KhaLo matches you with top-rated dishes from trusted kitchens nearby no endless scrolling.</p>
              </li>
              <li className="how-card">
                <span className="how-step">03</span>
                <span className="how-icon how-icon--green">
                  <span className="material-symbols-outlined">delivery_dining</span>
                </span>
                <h3 className="how-title">Enjoy it hot</h3>
                <p className="how-desc">Order in one tap and track your meal live until it&apos;s piping hot at your door.</p>
              </li>
            </ol>
          </div>
        </section>

        {/* SECTION: DECISION CARD */}
        <section className="decision-section" id="decision">
          <div className="container">
            <div className="decision-card">
              <div className="decision-glow decision-glow--right" aria-hidden="true"></div>
              <div className="decision-glow decision-glow--left" aria-hidden="true"></div>

              <div className="decision-content">
                <h2 className="decision-title">Not sure what to order?</h2>
                <p className="decision-desc">
                  Tell KhaLo what you&apos;re in the mood for, your budget, and how much time you have. We match your
                  mood to freshly prepared meals ready to roll.
                </p>
                <div className="decision-pills">
                  <div className="decision-pill">
                    <span className="material-symbols-outlined decision-pill-icon" aria-hidden="true">
                      tune
                    </span>
                    <span>Your Taste Profile</span>
                  </div>
                  <div className="decision-pill">
                    <span className="material-symbols-outlined decision-pill-icon" aria-hidden="true">
                      payments
                    </span>
                    <span>Pocket-Friendly Budget</span>
                  </div>
                  <div className="decision-pill">
                    <span className="material-symbols-outlined decision-pill-icon" aria-hidden="true">
                      timer
                    </span>
                    <span>Decided in 30 Seconds</span>
                  </div>
                </div>
                <div className="decision-actions">
                  <Link to="/find-my-meal" className="btn-primary" id="decision-findmeal-btn">
                    <span>Find My Meal</span>
                    <span className="material-symbols-outlined btn-icon">arrow_forward</span>
                  </Link>
                </div>
              </div>

              <div className="match-preview" aria-hidden="true">
                <div className="match-card">
                  <div className="match-head">
                    <span className="match-dot"></span>
                    <span>KhaLo is matching…</span>
                  </div>
                  <div className="match-row">
                    <span className="match-key">Mood</span>
                    <span className="match-val">
                      <span className="material-symbols-outlined match-val-icon" aria-hidden="true">
                        whatshot
                      </span>
                      <span>Spicy</span>
                    </span>
                  </div>
                  <div className="match-row">
                    <span className="match-key">Budget</span>
                    <span className="match-val">Under Rs. 1,000</span>
                  </div>
                  <div className="match-row">
                    <span className="match-key">Time</span>
                    <span className="match-val">30 mins</span>
                  </div>
                  <div className="match-result">
                    <span className="match-result-emoji" aria-hidden="true">
                      <span className="material-symbols-outlined match-result-icon">soup_kitchen</span>
                    </span>
                    <div>
                      <strong>Chicken Karahi (Half)</strong>
                      <small>98% match • Rs. 950</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: MIDNIGHT CRAVINGS */}
        <section className="midnight-wrap" id="midnight">
          <div className="container">
            <div className="midnight-section">
              <div className="midnight-glow midnight-glow-1" aria-hidden="true"></div>
              <div className="midnight-glow midnight-glow-2" aria-hidden="true"></div>
              <div className="midnight-container">
                <div className="midnight-header">
                  <div className="midnight-header-left">
                    <h2 className="midnight-title">Midnight Cravings</h2>
                    <p className="midnight-desc">
                      From 11 PM to 4 AM, get the best loaded fries, zinger burgers, and sweet treats delivered piping
                      hot.
                    </p>
                  </div>
                  <button
                    className="midnight-btn"
                    type="button"
                    id="midnight-explore-btn"
                    onClick={() => navigate('/menu')}
                  >
                    Explore Midnight Menu
                    <span className="material-symbols-outlined btn-icon">arrow_forward</span>
                  </button>
                </div>

                <div className="midnight-grid">
                  {MIDNIGHT_DISHES.map((dish) => {
                    const fav = isFavorite(dish.id);
                    return (
                      <article className="midnight-card" key={dish.id} data-dish-id={dish.id}>
                        <div className="midnight-img-container">
                          <img src={dish.image} alt={dish.alt} className="midnight-img" loading="lazy" />
                          <div className="midnight-img-overlay"></div>
                          <button
                            className={`fav-toggle fav-toggle--midnight${fav ? ' is-active' : ''}`}
                            aria-label="Save to favorites"
                            aria-pressed={fav}
                            type="button"
                            data-dish-id={dish.id}
                            onClick={(e) => handleToggleFavorite(e, dish)}
                          >
                            <span className="material-symbols-outlined">favorite</span>
                          </button>
                          <h3 className="midnight-card-title">{dish.title}</h3>
                        </div>
                        <div className="midnight-card-bottom">
                          <div>
                            <div className="midnight-card-meta">{dish.meta}</div>
                            <div className="midnight-card-price">Rs. {dish.price.toLocaleString()}</div>
                          </div>
                          <button
                            className="midnight-add-btn btn-add-cart"
                            type="button"
                            aria-label={`Add ${dish.title} to cart`}
                            onClick={(e) => handleOpenQuickView(e, dish.id)}
                          >
                            <span>Add to Cart</span>
                            <svg className="btn-cart-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                              />
                            </svg>
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: DEALS */}
        <section className="deals-section" id="deals">
          <div className="container">
            <div className="section-header">
              <div className="section-heading">
                <h2 className="section-title">Deals worth checking</h2>
                <p className="section-sub">Save while discovering delicious meals around town.</p>
              </div>
              <Link to="/deals" className="section-link" id="deals-view-all">
                <span>All Deals</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>
            <div className="deals-grid">
              <article className="deal-card deal-card--orange">
                <div>
                  <div className="deal-card-top">
                    <span className="deal-tag deal-tag--orange">20% OFF</span>
                    <span className="material-symbols-outlined deal-icon deal-icon--orange">local_offer</span>
                  </div>
                  <span className="deal-restaurant">KhaLo Kitchen &amp; Grills</span>
                  <h3 className="deal-title">20% off selected meals</h3>
                  <p className="deal-desc">
                    Applies to all handi, karahi and biryani orders above Rs. 1,500. Perfect for family dinners.
                  </p>
                </div>
                <div className="deal-footer">
                  <span className="deal-validity">
                    <span className="material-symbols-outlined">timer</span>
                    Valid today
                  </span>
                  <button
                    className="btn-deal"
                    type="button"
                    onClick={() => handleDealClick('20% off selected meals')}
                  >
                    Claim Deal
                  </button>
                </div>
              </article>

              <article className="deal-card deal-card--green">
                <div>
                  <div className="deal-card-top">
                    <span className="deal-tag deal-tag--green">FREE DELIVERY</span>
                    <span className="material-symbols-outlined deal-icon deal-icon--green">moped</span>
                  </div>
                  <span className="deal-restaurant">Karachi Biryani Hub</span>
                  <h3 className="deal-title">Free Weekend Delivery</h3>
                  <p className="deal-desc">
                    On all family platters and feast combos this weekend. Delivered piping hot straight to your door.
                  </p>
                </div>
                <div className="deal-footer">
                  <span className="deal-validity deal-validity--muted">
                    <span className="material-symbols-outlined">check_circle</span>
                    No min. order
                  </span>
                  <button
                    className="btn-deal btn-deal--ghost"
                    type="button"
                    onClick={() => handleDealClick('Free Weekend Delivery')}
                  >
                    View Menu
                  </button>
                </div>
              </article>

              <article className="deal-card deal-card--yellow">
                <div>
                  <div className="deal-card-top">
                    <span className="deal-tag deal-tag--yellow">SAVE RS. 600</span>
                    <span className="material-symbols-outlined deal-icon deal-icon--yellow">groups</span>
                  </div>
                  <span className="deal-restaurant">Spice Route Cafe</span>
                  <h3 className="deal-title">Family Feast Deal</h3>
                  <p className="deal-desc">
                    2 Shahi Dum Biryanis + 4 Char-grilled Seekh Kababs + Chilled Cold Drinks 1.5L pack.
                  </p>
                </div>
                <div className="deal-footer">
                  <div className="deal-prices">
                    <span className="deal-price-old">Rs. 3,200</span>
                    <span className="deal-price-new">Rs. 2,600</span>
                  </div>
                  <button
                    className="btn-deal"
                    type="button"
                    onClick={() => handleDealClick('Family Feast Deal')}
                  >
                    Order Combo
                  </button>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* SECTION: TESTIMONIALS */}
        <section className="reviews-section" id="reviews">
          <div className="container">
            <div className="section-header section-header--center">
              <div className="section-heading">
                <h2 className="section-title">What people are saying</h2>
                <p className="section-sub">Thousands of meal dilemmas solved every single day.</p>
              </div>
            </div>
            <div className="reviews-grid">
              <figure className="review-card">
                <div className="review-stars" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className="material-symbols-outlined review-star" aria-hidden="true">
                      star
                    </span>
                  ))}
                </div>
                <blockquote className="review-text">
                  &quot;Office se thak ke aao aur decide hi na ho kya khana hai KhaLo ne 30 second mein perfect karahi
                  suggest kar di.&quot;
                </blockquote>
                <figcaption className="review-author">
                  <span className="review-avatar review-avatar--orange" aria-label="Ayesha Raza">
                    <svg className="avatar-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </span>
                  <span>
                    <strong>Ayesha Raza</strong>
                    <small>Bahria Town, Karachi</small>
                  </span>
                </figcaption>
              </figure>

              <figure className="review-card review-card--featured">
                <div className="review-stars" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className="material-symbols-outlined review-star" aria-hidden="true">
                      star
                    </span>
                  ))}
                </div>
                <blockquote className="review-text">
                  &quot;Budget filter is gold. Students ke liye best Rs. 500 mein bhi itne achay options mil jaate
                  hain.&quot;
                </blockquote>
                <figcaption className="review-author">
                  <span className="review-avatar review-avatar--yellow" aria-label="Hamza Khan">
                    <svg className="avatar-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </span>
                  <span>
                    <strong>Hamza Khan</strong>
                    <small>Gulberg, Karahi</small>
                  </span>
                </figcaption>
              </figure>

              <figure className="review-card">
                <div className="review-stars" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className="material-symbols-outlined review-star" aria-hidden="true">
                      star
                    </span>
                  ))}
                </div>
                <blockquote className="review-text">
                  &quot;Family dinner ke liye Feast Deal order kiya, khana garam aur time pe aaya. Ab har weekend KhaLo
                  hi hota hai.&quot;
                </blockquote>
                <figcaption className="review-author">
                  <span className="review-avatar review-avatar--green" aria-label="Sana Malik">
                    <svg className="avatar-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </span>
                  <span>
                    <strong>Sana Malik</strong>
                    <small>DHA P5, Karachi</small>
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* SECTION: APP / NEWSLETTER CTA */}
        <section className="cta-section" id="get-app">
          <div className="container">
            <div className="cta-card">
              <div className="cta-glow" aria-hidden="true"></div>
              <div className="cta-content">
                <h2 className="cta-title">Hungry for deals? Stay in the loop.</h2>
                <p className="cta-desc">
                  Get exclusive Mango Deals, new kitchen launches and midnight specials straight to your inbox. No spam.
                  sirf khaana.
                </p>
                <form className="cta-form" id="newsletter-form" noValidate onSubmit={handleNewsletterSubmit}>
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    ref={newsletterRef}
                    type="email"
                    id="newsletter-email"
                    className="cta-input"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                  />
                  <button type="submit" className="cta-btn" id="newsletter-submit">
                    Subscribe
                    <span className="material-symbols-outlined btn-icon">send</span>
                  </button>
                </form>
                <p
                  className={`cta-form-msg${newsletterStatus.type === 'error' ? ' is-error' : ''}`}
                  id="newsletter-msg"
                  role="status"
                  aria-live="polite"
                >
                  {newsletterStatus.text && (
                    <>
                      <span className="material-symbols-outlined" aria-hidden="true">
                        {newsletterStatus.type === 'error' ? 'error' : 'restaurant'}
                      </span>
                      <span>{newsletterStatus.text}</span>
                    </>
                  )}
                </p>
              </div>
              <div className="cta-badges">
                <a
                  href="#appstore"
                  className="store-btn"
                  id="cta-appstore"
                  aria-label="Download on the App Store"
                  onClick={handleStoreClick}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.59 2.18-1.53 2.66-.39 6.6 1.1 8.76.73 1.06 1.6 2.24 2.73 2.2 1.1-.04 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.41 1.2-2.47-.03-.01-2.3-.88-2.32-3.5zM14.2 6.14c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.68-.92 2.67.97.08 1.96-.49 2.57-1.22z" />
                  </svg>
                  <span>
                    <small>Download on the</small>
                    <strong>App Store</strong>
                  </span>
                </a>
                <a
                  href="#playstore"
                  className="store-btn"
                  id="cta-playstore"
                  aria-label="Get it on Google Play"
                  onClick={handleStoreClick}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M3.6 2.3c-.2.2-.3.6-.3 1v17.4c0 .4.1.8.3 1l9.7-9.7L3.6 2.3zm10.8 10.8 2.7 2.7-11.4 6.5 8.7-9.2zm0-2.2L5.7 1.7l11.4 6.5-2.7 2.7zm3.9 3.9-3-3 3-3 3.4 1.9c1 .6 1 1.6 0 2.2l-3.4 1.9z" />
                  </svg>
                  <span>
                    <small>Get it on</small>
                    <strong>Google Play</strong>
                  </span>
                </a>
              </div>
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
