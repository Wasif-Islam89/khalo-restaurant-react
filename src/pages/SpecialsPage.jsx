import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { useModal } from '../context/ModalContext';
import { useToast } from '../context/ToastContext';
import '../styles/pages/khalo-specials.css';
import { resolveAssetPath } from '../utils/assetPath';

const SPECIAL_CATEGORIES = [
  { id: 'all', label: 'All Specials (8)', iconType: 'star' },
  { id: 'signature', label: 'Signature Meals (3)', iconType: 'shield' },
  { id: 'popular', label: 'Popular Picks (2)', iconType: 'bolt' },
  { id: 'combos', label: 'Special Combos (2)', iconType: 'users' },
  { id: 'seasonal', label: 'Seasonal Specials (1)', iconType: 'sun' },
];

const SPECIALS_CATALOG = [
  {
    id: 'spec-shahi-biryani',
    category: 'signature',
    title: 'KhaLo Grand Shahi Dum Biryani',
    alt: 'KhaLo Grand Shahi Dum Biryani',
    image: resolveAssetPath('Shahi Dum Biryani.jpg'),
    badge: 'SIGNATURE DUM',
    badgeClass: 'badge-saffron',
    metaLeft: 'Slow Dum Handi',
    serves: 'Serves 1-2',
    desc: 'Aged whole-grain saffron basmati cooked in its own juices with marinated bone-in chicken, fragrant Kewra essence, and pure desi ghee.',
    includedMeta: 'Fresh Handi',
    items: [
      '1x Clay Pot Slow-Cooked Chicken Biryani Handi',
      'Aged Saffron Basmati & Desi Ghee Infusion',
      'Chilled Zeera Raita & Fresh Kachumber Salad',
    ],
    price: 1290,
    priceSub: 'Fresh Handi Included',
    rating: 4.9,
    reviews: '1.4k',
    prepTime: '30-40 min',
    spiceLevel: 'Medium',
  },
  {
    id: 'spec-desi-karahi',
    category: 'signature',
    title: 'Peshawari Desi Ghee Lamb Karahi',
    alt: 'Peshawari Desi Ghee Lamb Karahi',
    image: resolveAssetPath('Chicken Karahi.jpg'),
    badge: 'PURE DESI MAKHAN',
    badgeClass: 'badge-ruby',
    metaLeft: 'Iron Wok Fired',
    serves: 'Serves 2-3',
    desc: 'Tender cuts simmered in pure country butter and fresh ripe tomatoes, seasoned only with coarse black pepper, sea salt, and ginger juliennes. Zero onions.',
    includedMeta: 'Iron Wok',
    items: [
      '1x Full Iron Wok Fresh Lamb Karahi',
      'Simmered in 100% Pure Country Desi Makhan',
      '2x Piping Hot Tandoori Roghni Naans',
    ],
    price: 1890,
    priceSub: 'Full Iron Wok',
    rating: 4.9,
    reviews: '980',
    prepTime: '35-40 min',
    spiceLevel: 'Spicy',
    portions: [
      { name: 'Full Iron Wok (Serves 2-3)', sub: 'Cooked in 100% pure desi makhan', price: 1890 },
      { name: 'Grand Feast Wok (Serves 4-5)', sub: 'Double portion + 4 Roghni Naans', price: 3450 },
    ],
  },
  {
    id: 'spec-seekh-platter',
    category: 'signature',
    title: 'Charcoal Seekh & Malai Platter',
    alt: 'Charcoal Seekh & Reshmi Malai Boti Platter',
    image: resolveAssetPath('Seekh & Malai Platter.jpg'),
    badge: 'WOODFIRE SMOKED',
    badgeClass: 'badge-saffron',
    metaLeft: 'Charcoal BBQ',
    serves: 'Serves 2',
    desc: '4 hand-pressed spiced beef seekh kababs paired with 6 melt-in-mouth cashew cream chicken malai botis, hot paratha, and mint raita.',
    includedMeta: 'Complete Platter',
    items: [
      '4x Hand-Pressed Spiced Beef Seekh Kababs',
      '6x Cashew-Cream Chicken Malai Botis',
      '2x Crisp Hot Puri Parathas & Mint Raita',
    ],
    price: 1450,
    priceSub: 'Complete Platter',
    rating: 4.9,
    reviews: '1.8k',
    prepTime: '25-30 min',
    spiceLevel: 'Mild',
    portions: [
      { name: 'Platter for Two', sub: '4 Beef Seekh + 8 Malai Boti + 2 Parathas', price: 1450 },
      { name: 'Jumbo BBQ Feast (Serves 4)', sub: '8 Seekh + 16 Malai Boti + 4 Parathas', price: 2750 },
    ],
  },
  {
    id: 'spec-master-smash',
    category: 'popular',
    title: 'KhaLo Master Smash Burger Double',
    alt: 'The KhaLo Master Smash Burger Double',
    image: resolveAssetPath('Smashed Double Burger.jpg'),
    badge: 'FRESH GRILLED CRAVE',
    badgeClass: 'badge-teal',
    metaLeft: 'Cast-Iron Smashed',
    serves: 'Serves 1',
    desc: 'Two 100g fresh prime beef patties smashed hard on cast iron for crispy lacy edges, doubled cheddar, caramelized onions, house burger sauce.',
    includedMeta: 'Burger Meal',
    items: [
      '2x 100g Cast-Iron Smashed Beef Patties',
      'Double Melted Cheddar & Caramelized Onions',
      '1x Portion Crispy Salted Fries + Secret Dip',
    ],
    price: 980,
    priceSub: 'Freshly Smashed',
    rating: 4.9,
    reviews: '1.1k',
    prepTime: '20-25 min',
    spiceLevel: 'Mild',
  },
  {
    id: 'spec-animal-fries',
    category: 'popular',
    title: 'Animal Mess Loaded Gourmet Fries',
    alt: 'Animal Mess Loaded Gourmet Fries',
    image: resolveAssetPath('Animal Fries Mess.jpg'),
    badge: 'MIDNIGHT HIT',
    badgeClass: 'badge-ruby',
    metaLeft: 'Loaded Appetizer',
    serves: 'Serves 2',
    desc: 'Crispy golden skin-on fries smothered in grilled chopped beef, melted smoked cheddar, secret caramelized sauce, and pickled jalapeños.',
    includedMeta: 'Share Box',
    items: [
      '1x Large Box Skin-On Golden French Fries',
      'Grilled Smashed Beef Mince & Smoked Cheddar',
      'Secret Animal Sauce & Pickled Jalapeño Rings',
    ],
    price: 650,
    priceSub: 'Large Share Box',
    rating: 4.8,
    reviews: '850',
    prepTime: '15-20 min',
    spiceLevel: 'Medium',
  },
  {
    id: 'spec-dawat-table',
    category: 'combos',
    title: 'Dawat-e-KhaLo Grand Table Pairing',
    alt: 'Dawat-e-KhaLo Grand Feast Table',
    image: resolveAssetPath('Shahi Dum Biryani.jpg'),
    badge: 'FAMILY GATHERING',
    badgeClass: 'badge-saffron',
    metaLeft: 'Curated Feast',
    serves: 'Serves 3-4',
    desc: '1x Full Dum Biryani Handi, 1x Half Desi Makhan Karahi, 4x Tandoori Roghni Naans, Fresh Mint Zeera Raita, and 1.5L Chilled Drink.',
    includedMeta: 'Feast Table',
    items: [
      '1x Full Handi Chicken Shahi Dum Biryani',
      '1x Half Desi Makhan Chicken Karahi',
      '4x Tandoori Roghni Naans + Zeera Raita',
      '1x 1.5L Chilled Soft Drink Included',
    ],
    price: 2650,
    priceSub: 'Complete Set Table',
    rating: 4.9,
    reviews: '720',
    prepTime: '35-45 min',
    spiceLevel: 'Medium',
  },
  {
    id: 'spec-midnight-crave',
    category: 'combos',
    title: 'Old Karachi Midnight Crave Box',
    alt: 'Old Karachi Midnight Crave Combo',
    image: resolveAssetPath('Loaded Beef Burger.jpg'),
    badge: 'DUAL CRAVING',
    badgeClass: 'badge-teal',
    metaLeft: 'Burger & Fries',
    serves: 'Serves 1-2',
    desc: '1x Loaded Double Smash Burger, 1x Box of Animal Style Fries, and 1x Molten Lava Cake slice for a sweet late-night finish.',
    includedMeta: 'Midnight Box',
    items: [
      '1x Loaded Double Beef Smash Burger',
      '1x Full Box Animal Mess Gourmet Fries',
      '1x Warm Belgian Molten Lava Cake Slice',
      '1x Chilled 345ml Soft Drink Included',
    ],
    price: 1620,
    priceSub: 'Burger + Fries + Dessert',
    rating: 4.8,
    reviews: '640',
    prepTime: '20-25 min',
    spiceLevel: 'Medium',
  },
  {
    id: 'spec-dessert-duo',
    category: 'seasonal',
    title: 'Matka Kheer & Belgian Lava Duo',
    alt: 'Matka Kheer & Warm Belgian Lava Duo',
    image: resolveAssetPath('Molten Lava Cake.jpg'),
    badge: 'SEASONAL PAIRING',
    badgeClass: 'badge-saffron',
    metaLeft: 'Handmade Dessert',
    serves: 'Serves 2',
    desc: 'Earthen clay pot zafrani rice kheer slow-simmered in whole milk paired with a warm dark Belgian chocolate molten cake with flowing center.',
    includedMeta: 'Duo Treat',
    items: [
      '1x Traditional Clay Matka Zafrani Rice Kheer',
      '1x Warm Belgian Dark Chocolate Lava Cake',
      'Infused with Cardamom & Pistachio Dust',
    ],
    price: 720,
    priceSub: 'Two Signature Desserts',
    rating: 4.9,
    reviews: '540',
    prepTime: '15-20 min',
    spiceLevel: 'None',
  },
];

const SPOTLIGHT_SPECIAL = {
  id: 'special-royal-biryani',
  title: 'Royal Shahi Mutton Dum Biryani',
  price: 1590,
  image: resolveAssetPath('Special Shahi Dum Biryani.jpg'),
  description:
    'Aged fragrant saffron basmati rice slow-sealed on marinated tender mutton cuts, natural kewra water, and pure country ghee. Cooked over smoldering embers.',
  rating: 4.9,
  reviews: '1.9k',
  prepTime: '35-45 min',
  spiceLevel: 'Medium',
  portions: [
    { name: 'Royal Handi (Serves 2)', sub: 'Clay sealed dum handi', price: 1590 },
    { name: 'Grand Daawat Thaal (Serves 4)', sub: 'With extra meat cuts & boiled eggs', price: 2990 },
  ],
};

function renderSpecialFilterIcon(type) {
  switch (type) {
    case 'star':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      );
    case 'shield':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      );
    case 'bolt':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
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
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
          />
        </svg>
      );
  }
}

export default function SpecialsPage() {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { openModal } = useModal();
  const { showToast } = useToast();

  const [activeCategory, setActiveCategory] = useState('all');
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    document.title = 'KhaLo — Specials';
  }, []);

  useEffect(() => {
    function handleScroll() {
      setShowBackToTop(window.scrollY > 400);
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const visibleSpecials = useMemo(() => {
    if (activeCategory === 'all') return SPECIALS_CATALOG;
    return SPECIALS_CATALOG.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleToggleSpecialFav = (e, item) => {
    e.stopPropagation();
    const added = toggleFavorite(item.id, {
      title: item.title,
      price: item.price,
      image: item.image,
      restaurant: 'KhaLo Kitchen • Specials',
      deliveryTime: '25-35',
      rating: 4.9,
      reviewsCount: 420,
      badgeText: 'Chef Special',
      badgeIcon: 'bolt',
      badgeClass: 'dish-badge--bestseller',
    });

    if (added) {
      showToast({
        type: 'favorite',
        title: item.title,
        desc: 'Added to your favorites wishlist',
        icon: 'favorite',
      });
    } else {
      showToast({
        type: 'unfavorite',
        title: item.title,
        desc: 'Dish removed from your saved favorites',
        icon: 'favorite_border',
      });
    }
  };

  const handleOpenSpecialModal = (item) => {
    openModal({
      id: item.id,
      title: item.title,
      price: item.price,
      image: item.image,
      description: item.desc || item.description,
      rating: item.rating || 4.9,
      reviews: item.reviews || '500+',
      prepTime: item.prepTime || '25-35 min',
      spiceLevel: item.spiceLevel || 'Medium',
      portions: item.portions,
    });
  };

  return (
    <>
      <main className="specials-main">
        {/* 1. SPECIALS HERO SECTION */}
        <section className="specials-hero-section">
          <div className="hero-backdrop" aria-hidden="true"></div>
          <div className="container">
            <div className="specials-hero-grid">
              <div className="specials-hero-editorial">
                <div className="specials-hero-eyebrow">
                  <span className="specials-hero-eyebrow-rule" aria-hidden="true"></span>
                  <span>KhaLo Specials • Artisanal Kitchen Showcase</span>
                </div>

                <h1 className="specials-hero-heading">
                  Authentic Craft, <span className="specials-heading-accent">Zero Compromises.</span>
                </h1>

                <p className="specials-hero-subtext">
                  Handpicked recipes perfected over generations. Real slow dum handis, 100% hand-cut fresh meats, pure
                  country desi ghee, and live charcoal embers cooked fresh to order across Karachi.
                </p>

                <div className="specials-manifesto-strip">
                  {[
                    '100% Hand-Cut Halal',
                    'Pure Desi Makhan & Ghee',
                    'Live Wood Charcoal',
                    'Slow Dough-Sealed Dum',
                  ].map((label) => (
                    <span className="manifesto-pill" key={label}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                      </svg>
                      {label}
                    </span>
                  ))}
                </div>

                <div className="specials-hero-actions">
                  <a
                    href="#specials-catalog"
                    className="specials-hero-btn-primary"
                    id="hero-scroll-specials-btn"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('specials-catalog')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    <span>Explore Specials</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" style={{ width: '17px', height: '17px' }}>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </a>
                  <Link to="/find-my-meal" className="specials-hero-btn-secondary">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ width: '17px', height: '17px' }}>
                      <path d="M12 2l2.4 5.6L20 10l-5.6 2.4L12 18l-2.4-5.6L4 10l5.6-2.4zM19 16l1.2 2.8L23 20l-2.8 1.2L19 24l-1.2-2.8L15 20l2.8-1.2z" />
                    </svg>
                    <span>Find My Meal</span>
                  </Link>
                </div>
              </div>

              <div className="specials-spotlight-wrap">
                <div className="specials-spotlight-frame">
                  <div className="specials-spotlight-backdrop" aria-hidden="true"></div>

                  <div className="specials-spotlight-card">
                    <div className="specials-spotlight-img-wrap">
                      <img
                        src={SPOTLIGHT_SPECIAL.image}
                        alt="KhaLo Grand Shahi Dum Mutton Biryani"
                        className="specials-spotlight-img"
                        fetchPriority="high"
                      />
                      <div className="specials-spotlight-badge">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                        </svg>
                        <span>CROWN JEWEL RECIPE</span>
                      </div>
                    </div>

                    <div className="specials-spotlight-body">
                      <div className="specials-spotlight-tag">Chef&apos;s Signature Dum Handi</div>
                      <h2 className="specials-spotlight-title">{SPOTLIGHT_SPECIAL.title}</h2>
                      <p className="specials-spotlight-desc">{SPOTLIGHT_SPECIAL.description}</p>

                      <div className="specials-spotlight-footer">
                        <div className="specials-spotlight-price">
                          <div className="specials-spotlight-price-row">
                            <span className="specials-spotlight-now">Rs. 1,590</span>
                            <span className="specials-spotlight-was">Rs. 1,890</span>
                          </div>
                          <span className="specials-spotlight-save">Fresh Clay Handi Included</span>
                        </div>

                        <button
                          type="button"
                          className="btn-add btn-add-special specials-spotlight-btn"
                          aria-label="Add Royal Shahi Mutton Dum Biryani to cart"
                          onClick={() => openModal(SPOTLIGHT_SPECIAL)}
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

        {/* 2. CATEGORY FILTER TOOLBAR */}
        <nav className="specials-filter-wrapper" id="specials-catalog" aria-label="Filter Specials Categories">
          <div className="container">
            <div className="specials-filter-inner">
              <div className="specials-filter-pills">
                {SPECIAL_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    className={`special-filter-pill${activeCategory === cat.id ? ' active' : ''}`}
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
                    {renderSpecialFilterIcon(cat.iconType)}
                    <span>{cat.label}</span>
                  </button>
                ))}
              </div>

              <div className="specials-counter-tag">
                Showing <strong id="specials-counter-count">{visibleSpecials.length}</strong> Masterpiece Curations
              </div>
            </div>
          </div>
        </nav>

        {/* 3. SPECIALS CATALOG */}
        <section className="specials-catalog-section">
          <div className="container">
            <div className="specials-grid" id="specials-grid">
              {visibleSpecials.map((item) => {
                const fav = isFavorite(item.id);
                return (
                  <article className="special-card" key={item.id} data-category={item.category}>
                    <div className="special-card-img-wrap">
                      <img src={item.image} alt={item.alt} className="special-card-img" />
                      <span className={`special-card-badge ${item.badgeClass}`}>{item.badge}</span>
                      <button
                        type="button"
                        className={`special-card-fav-btn${fav ? ' is-active' : ''}`}
                        data-dish-id={item.id}
                        aria-label="Save to favorites"
                        onClick={(e) => handleToggleSpecialFav(e, item)}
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
                    <div className="special-card-body">
                      <div className="special-card-meta-row">
                        <span>{item.metaLeft}</span>
                        <span className="special-card-serves">{item.serves}</span>
                      </div>
                      <h3 className="special-card-title">{item.title}</h3>
                      <p className="special-card-desc">{item.desc}</p>

                      <div className="special-items-box">
                        <div className="special-items-header">
                          <span className="special-items-tag">
                            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                            </svg>
                            What&apos;s Included:
                          </span>
                          <span className="special-items-meta">{item.includedMeta}</span>
                        </div>
                        <ul className="special-items-list">
                          {item.items.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="special-card-footer">
                        <div className="special-price">
                          Rs. {item.price.toLocaleString()}
                          <small>{item.priceSub}</small>
                        </div>
                        <button
                          type="button"
                          className="btn-add-special"
                          aria-label={`Add ${item.title} to order`}
                          onClick={() => handleOpenSpecialModal(item)}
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

        {/* 4. KITCHEN MANIFESTO & BRAND HONESTY STRIP */}
        <section className="specials-heritage-section">
          <div className="container">
            <div className="specials-heritage-header">
              <h2 className="specials-heritage-title">The 4 Honest Truths of KhaLo</h2>
              <p className="specials-heritage-sub">
                Why our specials don&apos;t rely on synthetic sauces, food coloring, or misleading promotional claims.
              </p>
            </div>

            <div className="specials-heritage-grid">
              <div className="heritage-card">
                <div className="heritage-icon-wrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <h4>100% Hand-Cut Meats Daily</h4>
                <p>
                  We source prime, certified fresh livestock every dawn. Never frozen, never preserved in tenderizing
                  chemicals.
                </p>
              </div>

              <div className="heritage-card">
                <div className="heritage-icon-wrap">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.61 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67z" />
                  </svg>
                </div>
                <h4>Wood Charcoal &amp; Dum Embers</h4>
                <p>
                  Our handis are sealed with kneaded dough and cooked slowly on dying embers. No industrial microwave
                  shortcuts.
                </p>
              </div>

              <div className="heritage-card">
                <div className="heritage-icon-wrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                    />
                  </svg>
                </div>
                <h4>Zero Synthetic Essences</h4>
                <p>
                  Pure country butter, whole saffron threads, and stone-ground spices. Real culinary warmth that respects
                  your body.
                </p>
              </div>

              <div className="heritage-card">
                <div className="heritage-icon-wrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <rect x="1" y="3" width="15" height="13" strokeWidth="2" rx="2" />
                    <polygon points="16 8 20 8 23 11 23 16 16 16" strokeWidth="2" />
                    <circle cx="5.5" cy="18.5" r="2.5" strokeWidth="2" />
                    <circle cx="18.5" cy="18.5" r="2.5" strokeWidth="2" />
                  </svg>
                </div>
                <h4>Thermal Foil Dispatch</h4>
                <p>
                  Dispatched in tamper-proof thermal insulation bags so the fragrant steam stays locked until it reaches
                  your dining table.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <button
        id="back-to-top"
        className={`back-to-top${showBackToTop ? ' is-visible' : ''}`}
        type="button"
        aria-label="Back to top"
        title="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <span className="material-symbols-outlined" aria-hidden="true">
          arrow_upward
        </span>
      </button>
    </>
  );
}
