import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { useModal } from '../context/ModalContext';
import { useToast } from '../context/ToastContext';
import '../styles/pages/deals.css';
import { resolveAssetPath } from '../utils/assetPath';

const VOUCHERS = [
  {
    code: 'KHALO20',
    badge: '20% OFF',
    tag: 'Orders above Rs. 1,500',
    title: 'Flat 20% on Handi & Karahi',
    desc: 'Valid on all slow-cooked desi ghee karahis, handis, and family platters.',
    iconType: 'currency',
  },
  {
    code: 'FREEDEL',
    badge: 'FREE RIDER',
    tag: 'Orders above Rs. 800',
    title: 'Zero Delivery Fee',
    desc: 'Get completely free express doorstep delivery across all Karachi delivery zones.',
    iconType: 'truck',
  },
  {
    code: 'FEAST500',
    badge: 'RS. 500 OFF',
    tag: 'Feasts above Rs. 2,500',
    title: 'Family Feast Big Saver',
    desc: 'Instant flat Rs. 500 discount on big gatherings and jumbo handi combos.',
    iconType: 'users',
  },
  {
    code: 'MIDNIGHT40',
    badge: 'MIDNIGHT 40%',
    tag: '11:00 PM – 4:00 AM',
    title: 'Late Night Munchies Deal',
    desc: '40% discount on all double smash burgers, loaded animal fries, and desserts.',
    iconType: 'moon',
  },
];

const DEAL_CATEGORIES = [
  { id: 'all', label: 'All Deals (6)', iconType: 'bolt' },
  { id: 'family', label: 'Family Feasts (2)', iconType: 'users' },
  { id: 'bbq', label: 'Karahi & BBQ (2)', iconType: 'grill' },
  { id: 'combos', label: 'Burger Boxes (1)', iconType: 'burger' },
  { id: 'midnight', label: 'Midnight Specials (1)', iconType: 'moon' },
];

const DEALS_CATALOG = [
  {
    id: 'deal-royal-feast',
    category: 'family',
    title: 'Royal Shahi Family Handi Feast',
    categoryLabel: 'Family Feast • Serves 3-4',
    desc: 'Rich aromatic saffron dum basmati with succulent chicken, accompanied by butter naan, fresh raita, and chilled drinks.',
    image: resolveAssetPath('Shahi Dum Biryani.jpg'),
    alt: 'Royal Shahi Feast for 4',
    badge: 'SAVE RS. 650',
    badgeClass: '',
    items: [
      '1x Family Handi Shahi Dum Biryani',
      '1x Half Desi Chicken Karahi',
      '2x Roghni Naan + Zeera Raita',
      '1x 1.5 Litre Chilled Cold Drink',
    ],
    price: 2550,
    originalPrice: 3200,
    saveText: 'Save 20% Today',
    rating: 4.9,
    reviews: '1.2k',
    prepTime: '30-40 min',
    spiceLevel: 'Medium',
  },
  {
    id: 'deal-makhan-karahi',
    category: 'bbq',
    title: 'Desi Makhan Karahi & Naan Feast',
    categoryLabel: 'Desi Karahi • Serves 2-3',
    desc: 'Full wok cooked in pure country butter (makhan), black pepper, fresh ginger julienne, and tender chicken.',
    image: resolveAssetPath('Chicken Karahi.jpg'),
    alt: 'Desi Makhan Karahi Feast',
    badge: 'HOT DEAL',
    badgeClass: '',
    items: [
      '1x Full Desi Makhan Chicken Karahi',
      '4x Tandoori Garlic Butter Naan',
      'Fresh Mint Raita + Kachumber Salad',
    ],
    price: 1790,
    originalPrice: 2200,
    saveText: 'Save Rs. 410',
    rating: 4.9,
    reviews: '940',
    prepTime: '35-40 min',
    spiceLevel: 'Spicy',
  },
  {
    id: 'deal-bbq-lovers',
    category: 'bbq',
    title: 'Charcoal BBQ Smoke Lovers Box',
    categoryLabel: 'Charcoal BBQ • Serves 2',
    desc: 'Flame-grilled beef seekh kababs & cream-marinated malai boti pieces served with piping hot parathas.',
    image: resolveAssetPath('Seekh & Malai Platter.jpg'),
    alt: 'Charcoal BBQ Lovers Box',
    badge: 'BESTSELLER',
    badgeClass: '',
    items: [
      '4x Spiced Beef Seekh Kababs',
      '6x Smoked Reshmi Malai Boti',
      '2x Crispy Puri Parathas + Dips',
    ],
    price: 1490,
    originalPrice: 1850,
    saveText: 'Save Rs. 360',
    rating: 4.9,
    reviews: '1.1k',
    prepTime: '25-35 min',
    spiceLevel: 'Medium',
  },
  {
    id: 'deal-burger-duo',
    category: 'combos',
    title: 'Smashed Double Burger Duo Box',
    categoryLabel: 'Burger Box • Serves 2',
    desc: 'Two juicy prime smashed double beef burgers with cheddar cheese slices, large fries, and 2 chilled drinks.',
    image: resolveAssetPath('Smashed Double Burger.jpg'),
    alt: 'Smashed Double Burger Duo',
    badge: 'FREE FRIES',
    badgeClass: 'badge-green',
    items: [
      '2x Smashed Double Beef Burgers',
      '1x Loaded Animal Style Fries Box',
      '2x Chilled Cold Drink Cans (250ml)',
    ],
    price: 1650,
    originalPrice: 2100,
    saveText: 'Save Rs. 450',
    rating: 4.8,
    reviews: '1.4k',
    prepTime: '20-25 min',
    spiceLevel: 'Mild',
  },
  {
    id: 'deal-mutton-mega',
    category: 'family',
    title: 'Mutton Dum Biryani Royal Mega Box',
    categoryLabel: 'Royal Dum • Serves 3-4',
    desc: 'Overnight marinated fresh mutton cuts slow-sealed on fragrant saffron basmati rice with Kewra essence.',
    image: resolveAssetPath('Special Shahi Dum Biryani.jpg'),
    alt: 'Special Mutton Dum Biryani Mega Feast',
    badge: 'CHEF SPECIAL',
    badgeClass: '',
    items: [
      '2x Full Mutton Dum Biryani Handis',
      '2x Spiced Zeera Raita + Salad',
      '2x Fresh Mint Margaritas',
    ],
    price: 2190,
    originalPrice: 2680,
    saveText: 'Save Rs. 490',
    rating: 4.9,
    reviews: '1.8k',
    prepTime: '30-35 min',
    spiceLevel: 'Medium',
  },
  {
    id: 'deal-dessert-crave',
    category: 'midnight',
    title: 'Midnight Sweet Tooth Crave Bundle',
    categoryLabel: 'Dessert Bundle • Serves 2',
    desc: 'Warm dark chocolate molten lava cake with flowing center, paired with traditional cardamom saffron kheer.',
    image: resolveAssetPath('Molten Lava Cake.jpg'),
    alt: 'Midnight Dessert Crave Box',
    badge: 'LATE NIGHT HIT',
    badgeClass: 'badge-purple',
    items: [
      '1x Warm Belgian Molten Lava Cake',
      '1x Zafrani Matka Kheer (Clay Pot)',
      '1x Vanilla Bean Ice Cream Cup',
    ],
    price: 680,
    originalPrice: 890,
    saveText: 'Save Rs. 210',
    rating: 4.9,
    reviews: '290',
    prepTime: '15-25 min',
    spiceLevel: 'None',
  },
];

const SPOTLIGHT_DEAL = {
  id: 'deal-bbq-night',
  title: 'Grand Karachi BBQ Night Platter',
  price: 1490,
  image: resolveAssetPath('Seekh & Malai Platter.jpg'),
  description:
    '4 Beef Seekh Kababs, 8 Malai Boti skewers, 2 Crispy Parathas, spiced mint raita, and 2 chilled soft drinks.',
  rating: 4.9,
  reviews: '1.6k',
  prepTime: '25-35 min',
  spiceLevel: 'Medium',
  portions: [
    { name: 'Weekend BBQ Feast (Serves 2-3)', sub: 'Was Rs. 2,150 • 30% OFF', price: 1490 },
    { name: 'Mega Feast (Serves 4-5)', sub: 'Double skewers + 4 Parathas + 4 Drinks', price: 2690 },
  ],
};

function computeMidnightCountdown() {
  const now = new Date();
  const midnight = new Date();
  midnight.setHours(24, 0, 0, 0);
  const diff = midnight - now;

  if (diff <= 0) {
    return { hours: '00', mins: '00', secs: '00' };
  }
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const secs = Math.floor((diff % (1000 * 60)) / 1000);
  return {
    hours: String(hours).padStart(2, '0'),
    mins: String(mins).padStart(2, '0'),
    secs: String(secs).padStart(2, '0'),
  };
}

function renderVoucherIcon(type) {
  switch (type) {
    case 'currency':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      );
    case 'truck':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <rect x="1" y="3" width="15" height="13" strokeWidth="2" rx="2" />
          <polygon points="16 8 20 8 23 11 23 16 16 16" strokeWidth="2" />
          <circle cx="5.5" cy="18.5" r="2.5" strokeWidth="2" />
          <circle cx="18.5" cy="18.5" r="2.5" strokeWidth="2" />
        </svg>
      );
    case 'users':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.3 2a10 10 0 00-1.9 19.8 10 10 0 009.6-9.6A10 10 0 0112.3 2z" />
        </svg>
      );
  }
}

function renderFilterIcon(type) {
  switch (type) {
    case 'bolt':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M11 21h-1l1-7H7.5c-.88 0-.33-.75-.31-.78C8.48 10.94 10.42 7.54 13 3h1l-1 7h3.5c.49 0 .56.33.47.51l-6 10.49z" />
        </svg>
      );
    case 'users':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      );
    case 'grill':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M4 11a8 8 0 0016 0H4zm4 4v5m8-5v5m-4-5v3M8 6a2 2 0 012-2m4 0a2 2 0 012 2"
          />
        </svg>
      );
    case 'burger':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M4 10a8 8 0 0116 0H4zm0 4h16M5 18h14a2 2 0 002-2v-2H3v2a2 2 0 002 2z"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.3 2a10 10 0 00-1.9 19.8 10 10 0 009.6-9.6A10 10 0 0112.3 2z" />
        </svg>
      );
  }
}

export default function DealsPage() {
  const { applyPromoCode } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { openModal } = useModal();
  const { showToast } = useToast();

  const [countdown, setCountdown] = useState(computeMidnightCountdown);
  const [copiedCode, setCopiedCode] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState({ type: '', text: '' });
  const [showBackToTop, setShowBackToTop] = useState(false);

  const copyTimerRef = useRef(null);
  const newsletterRef = useRef(null);

  useEffect(() => {
    document.title = 'KhaLo — Deals & Offers';
  }, []);

  // Live Midnight Countdown Timer
  useEffect(() => {
    const intervalId = setInterval(() => {
      setCountdown(computeMidnightCountdown());
    }, 1000);
    return () => {
      clearInterval(intervalId);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  // Back to Top
  useEffect(() => {
    function handleScroll() {
      setShowBackToTop(window.scrollY > 400);
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const visibleDeals = useMemo(() => {
    if (activeCategory === 'all') return DEALS_CATALOG;
    return DEALS_CATALOG.filter((deal) => deal.category === activeCategory);
  }, [activeCategory]);

  const handleCopyVoucher = (code) => {
    applyPromoCode(code);

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopiedCode(code);
    showToast('Code Copied', 'content_copy');

    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => {
      setCopiedCode('');
    }, 2200);
  };

  const handleToggleDealFavorite = (e, deal) => {
    e.stopPropagation();
    const added = toggleFavorite(deal.id, {
      title: deal.title,
      price: deal.price,
      image: deal.image,
      restaurant: 'KhaLo Feast & Combos',
      deliveryTime: '25-35',
      rating: 4.9,
      reviewsCount: 380,
      badgeText: 'Hot Deal',
      badgeIcon: 'local_offer',
      badgeClass: 'dish-badge--yellow',
    });

    if (added) {
      showToast({
        type: 'favorite',
        title: deal.title,
        desc: 'Deal saved to your favorites wishlist',
        icon: 'favorite',
      });
    } else {
      showToast({
        type: 'unfavorite',
        title: deal.title,
        desc: 'Deal removed from your saved favorites',
        icon: 'favorite_border',
      });
    }
  };

  const handleOpenDealModal = (deal) => {
    openModal({
      id: deal.id,
      title: deal.title,
      price: deal.price,
      image: deal.image,
      description: deal.desc || deal.description,
      rating: deal.rating || 4.9,
      reviews: deal.reviews || '500+',
      prepTime: deal.prepTime || '25-35 min',
      spiceLevel: deal.spiceLevel || 'Medium',
      portions: deal.portions,
    });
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
    showToast('KhaLo Mobile App coming soon on iOS & Android!', 'smartphone');
  };

  return (
    <>
      <main className="deals-main">
        {/* 1. DEALS HERO & FLASH SALE SPOTLIGHT */}
        <section className="deals-hero-section">
          <div className="hero-backdrop" aria-hidden="true"></div>
          <div className="container">
            <div className="deals-hero-grid">
              <div className="deals-hero-editorial">
                <div className="deals-hero-eyebrow">
                  <span className="deals-hero-eyebrow-rule" aria-hidden="true"></span>
                  <span>KhaLo Hot Deals • Karachi Daily Combos</span>
                </div>

                <h1 className="deals-hero-heading">
                  Feast Big, <span className="deals-heading-accent">Spend Less.</span>
                </h1>

                <p className="deals-hero-subtext">
                  Handcrafted family feast bundles, flash discounts, and midnight specials straight from our slow dum
                  handis and charcoal grills. Cooked fresh to order, delivered steaming hot across Karachi.
                </p>

                <div className="deals-countdown-box">
                  <div className="deals-countdown-tag">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.61 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67z" />
                    </svg>
                    <span>Today&apos;s Flash Deals End In:</span>
                  </div>
                  <div className="deals-countdown-timer">
                    <span className="timer-block">
                      <strong id="deal-hours">{countdown.hours}</strong>
                      <small>Hrs</small>
                    </span>
                    <span className="timer-sep">:</span>
                    <span className="timer-block">
                      <strong id="deal-mins">{countdown.mins}</strong>
                      <small>Min</small>
                    </span>
                    <span className="timer-sep">:</span>
                    <span className="timer-block">
                      <strong id="deal-secs">{countdown.secs}</strong>
                      <small>Sec</small>
                    </span>
                  </div>
                </div>

                <div className="deals-hero-actions">
                  <a
                    href="#deals-catalog"
                    className="deals-hero-btn-primary"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('deals-catalog')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    <span>Explore All Deals</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </a>
                  <a
                    href="#vouchers"
                    className="deals-hero-btn-secondary"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('vouchers')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M7 7h.01M7 3h5a1.99 1.99 0 011.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.99 1.99 0 013 12V7a4 4 0 014-4z"
                      />
                    </svg>
                    <span>Coupon Vault</span>
                  </a>
                </div>
              </div>

              <div className="deals-spotlight-wrap">
                <div className="deals-spotlight-frame">
                  <div className="deals-spotlight-backdrop" aria-hidden="true"></div>

                  <div className="deals-spotlight-card">
                    <div className="deals-spotlight-img-wrap">
                      <img
                        src={SPOTLIGHT_DEAL.image}
                        alt="Grand Karachi BBQ Weekend Feast"
                        className="deals-spotlight-img"
                        fetchPriority="high"
                      />
                      <div className="deals-spotlight-badge">
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M11 21h-1l1-7H7.5c-.88 0-.33-.75-.31-.78C8.48 10.94 10.42 7.54 13 3h1l-1 7h3.5c.49 0 .56.33.47.51l-6 10.49z" />
                        </svg>
                        <span>SAVE 30% TODAY</span>
                      </div>
                    </div>

                    <div className="deals-spotlight-body">
                      <div className="deals-spotlight-tag">Featured Weekend Feast</div>
                      <h2 className="deals-spotlight-title">{SPOTLIGHT_DEAL.title}</h2>
                      <p className="deals-spotlight-desc">{SPOTLIGHT_DEAL.description}</p>

                      <div className="deals-spotlight-footer">
                        <div className="deals-spotlight-price">
                          <div className="deals-spotlight-price-row">
                            <span className="deals-spotlight-now">Rs. 1,490</span>
                            <span className="deals-spotlight-was">Rs. 2,150</span>
                          </div>
                          <span className="deals-spotlight-save">You Save Rs. 660 (30% OFF)</span>
                        </div>

                        <button
                          type="button"
                          className="deals-spotlight-btn"
                          aria-label="Add Grand Karachi BBQ Night Platter deal to cart"
                          onClick={() => openModal(SPOTLIGHT_DEAL)}
                        >
                          <span>Add to Cart</span>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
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

        {/* 2. PROMO VOUCHER VAULT */}
        <section className="vouchers-section" id="vouchers">
          <div className="container">
            <div className="section-header-row">
              <div>
                <h2 className="section-header-title">Exclusive Promo Vouchers</h2>
                <p className="section-header-sub">
                  Click any coupon code below to copy and apply directly at checkout.
                </p>
              </div>
            </div>

            <div className="vouchers-grid">
              {VOUCHERS.map((voucher) => {
                const isCopied = copiedCode === voucher.code;
                return (
                  <div className="voucher-ticket" key={voucher.code}>
                    <div className="voucher-ticket-top">
                      <div>
                        <div className="voucher-discount-badge">{voucher.badge}</div>
                        <div className="voucher-discount-tag">{voucher.tag}</div>
                      </div>
                      <div className="voucher-icon-wrap" aria-hidden="true">
                        {renderVoucherIcon(voucher.iconType)}
                      </div>
                    </div>
                    <div className="voucher-details">
                      <h4>{voucher.title}</h4>
                      <p>{voucher.desc}</p>
                    </div>
                    <div className="voucher-footer-box">
                      <div className="voucher-copy-box">
                        <span className="voucher-code-text">{voucher.code}</span>
                        <button
                          type="button"
                          className={`voucher-copy-btn${isCopied ? ' copied' : ''}`}
                          data-code={voucher.code}
                          aria-label={`Copy voucher code ${voucher.code}`}
                          onClick={() => handleCopyVoucher(voucher.code)}
                        >
                          {isCopied ? (
                            <>
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                              </svg>
                              <span>Copied!</span>
                            </>
                          ) : (
                            <>
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="2"
                                  d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"
                                />
                              </svg>
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                      <Link
                        to={`/cart?promo=${voucher.code}`}
                        className="voucher-apply-btn"
                        data-code={voucher.code}
                        title={`Apply ${voucher.code} at checkout`}
                        onClick={() => applyPromoCode(voucher.code)}
                      >
                        <span>Use in Cart</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. STICKY CATEGORY FILTER TOOLBAR */}
        <nav className="deals-filter-wrapper" id="deals-catalog" aria-label="Filter Deal Categories">
          <div className="container">
            <div className="deals-filter-inner">
              <div className="deals-filter-pills">
                {DEAL_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    className={`deal-filter-pill${activeCategory === cat.id ? ' active' : ''}`}
                    data-category={cat.id}
                    onClick={(e) => {
                      setActiveCategory(cat.id);
                      e.currentTarget.scrollIntoView({
                        behavior: 'smooth',
                        inline: 'center',
                        block: 'nearest',
                      });
                    }}
                  >
                    {renderFilterIcon(cat.iconType)}
                    <span>{cat.label}</span>
                  </button>
                ))}
              </div>

              <div className="deals-counter-tag">
                Showing <strong id="deals-counter-count">{visibleDeals.length}</strong> Handcrafted Combos
              </div>
            </div>
          </div>
        </nav>

        {/* 4. DEALS CATALOG */}
        <section className="deals-catalog-section">
          <div className="container">
            <div className="deals-grid" id="deals-grid">
              {visibleDeals.map((deal) => {
                const fav = isFavorite(deal.id);
                return (
                  <article className="deal-card" key={deal.id} data-category={deal.category}>
                    <div className="deal-card-img-wrap">
                      <img src={deal.image} alt={deal.alt} className="deal-card-img" />
                      <span className={`deal-card-badge${deal.badgeClass ? ` ${deal.badgeClass}` : ''}`}>
                        {deal.badge}
                      </span>
                      <button
                        type="button"
                        className={`deal-card-fav-btn${fav ? ' is-active' : ''}`}
                        data-deal-id={deal.id}
                        aria-label="Save deal to favorites"
                        onClick={(e) => handleToggleDealFavorite(e, deal)}
                      >
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                          />
                        </svg>
                      </button>
                    </div>
                    <div className="deal-card-body">
                      <span className="deal-card-category">{deal.categoryLabel}</span>
                      <h3 className="deal-card-title">{deal.title}</h3>
                      <p className="deal-card-desc">{deal.desc}</p>
                      <div className="deal-items-list">
                        {deal.items.map((itemText) => (
                          <div className="deal-item-row" key={itemText}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                            </svg>
                            <span>{itemText}</span>
                          </div>
                        ))}
                      </div>
                      <div className="deal-card-footer">
                        <div className="deal-price-col">
                          <div className="deal-price-current-row">
                            <span className="deal-price-current">Rs. {deal.price.toLocaleString()}</span>
                            <span className="deal-price-original">
                              Rs. {deal.originalPrice.toLocaleString()}
                            </span>
                          </div>
                          <span className="deal-save-chip">{deal.saveText}</span>
                        </div>
                        <button
                          type="button"
                          className="btn-add-deal"
                          aria-label={`Add ${deal.title} to cart`}
                          onClick={() => handleOpenDealModal(deal)}
                        >
                          <span>Add to Cart</span>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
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

        {/* 5. KITCHEN TRUST & QUALITY PROMISE STRIP */}
        <section className="deals-trust-section">
          <div className="container">
            <div className="deals-trust-grid">
              <div className="deals-trust-card">
                <div className="deals-trust-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <div className="deals-trust-text">
                  <strong>100% Halal Hand-Cut</strong>
                  <small>Certified fresh meats &amp; desi ghee</small>
                </div>
              </div>

              <div className="deals-trust-card">
                <div className="deals-trust-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.61 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67z" />
                  </svg>
                </div>
                <div className="deals-trust-text">
                  <strong>Fresh To Order</strong>
                  <small>Never pre-cooked or stored</small>
                </div>
              </div>

              <div className="deals-trust-card">
                <div className="deals-trust-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                    <rect x="1" y="3" width="15" height="13" strokeWidth="2" rx="2" />
                    <polygon points="16 8 20 8 23 11 23 16 16 16" strokeWidth="2" />
                    <circle cx="5.5" cy="18.5" r="2.5" strokeWidth="2" />
                    <circle cx="18.5" cy="18.5" r="2.5" strokeWidth="2" />
                  </svg>
                </div>
                <div className="deals-trust-text">
                  <strong>Express Dispatch</strong>
                  <small>25–35 mins avg. delivery time</small>
                </div>
              </div>

              <div className="deals-trust-card">
                <div className="deals-trust-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
                <div className="deals-trust-text">
                  <strong>Thermal Foil Sealed</strong>
                  <small>100% tamper-proof packaging</small>
                </div>
              </div>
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
                  Get exclusive Weekend Deals, new kitchen launches and midnight specials straight to your inbox. No spam.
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
