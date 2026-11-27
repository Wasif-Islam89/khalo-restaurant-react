import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useFavorites } from '../context/FavoritesContext';
import { useModal } from '../context/ModalContext';
import { useToast } from '../context/ToastContext';
import '../styles/pages/find-my-meal.css';
import { resolveAssetPath } from '../utils/assetPath';

const DISHES_DB = [
  {
    id: 'shahi-dum-biryani-sp',
    title: 'Special Shahi Dum Biryani',
    restaurant: 'KhaLo Kitchen • Clifton',
    locality: 'Clifton',
    price: 1150,
    image: resolveAssetPath('Special Shahi Dum Biryani.jpg'),
    category: 'desi',
    mood: 'desi',
    deliveryTime: '25-35',
    deliveryMinutes: 30,
    rating: 4.9,
    reviewsCount: 420,
    spiceLevel: 'spicy',
    badgeClass: 'dish-badge--bestseller',
    badgeIcon: 'bolt',
    badgeText: 'Bestseller',
    matchBaseScore: 99,
  },
  {
    id: 'chicken-karahi',
    title: 'Desi Chicken Karahi',
    restaurant: 'Shinwari Dera • Highway',
    locality: 'Highway',
    price: 950,
    image: resolveAssetPath('Chicken Karahi.jpg'),
    category: 'desi',
    mood: 'desi',
    deliveryTime: '30-40',
    deliveryMinutes: 35,
    rating: 4.8,
    reviewsCount: 310,
    spiceLevel: 'spicy',
    badgeClass: 'dish-badge--default',
    badgeIcon: 'whatshot',
    badgeText: 'Slow-cooked',
    matchBaseScore: 97,
  },
  {
    id: 'smashed-double-burger',
    title: 'Smashed Double Burger',
    restaurant: 'Burger Lab • Gulshan',
    locality: 'Gulshan',
    price: 890,
    image: resolveAssetPath('Smashed Double Burger.jpg'),
    category: 'fastfood',
    mood: 'fastfood',
    deliveryTime: '20-25',
    deliveryMinutes: 20,
    rating: 4.9,
    reviewsCount: 410,
    spiceLevel: 'medium',
    badgeClass: 'dish-badge--green',
    badgeIcon: 'local_shipping',
    badgeText: 'Free Delivery',
    matchBaseScore: 96,
  },
  {
    id: 'loaded-beef-burger',
    title: 'Loaded Beef Burger',
    restaurant: 'Smash Shack • DHA Phase 6',
    locality: 'DHA',
    price: 820,
    image: resolveAssetPath('Loaded Beef Burger.jpg'),
    category: 'fastfood',
    mood: 'fastfood',
    deliveryTime: '25-30',
    deliveryMinutes: 25,
    rating: 4.7,
    reviewsCount: 195,
    spiceLevel: 'medium',
    badgeClass: 'dish-badge--yellow',
    badgeIcon: 'local_offer',
    badgeText: 'Hot Deal',
    matchBaseScore: 94,
  },
  {
    id: 'seekh-malai-platter',
    title: 'Seekh & Malai Platter',
    restaurant: 'Kababjees • Clifton',
    locality: 'Clifton',
    price: 1290,
    image: resolveAssetPath('Seekh & Malai Platter.jpg'),
    category: 'bbq',
    mood: 'desi',
    deliveryTime: '30-40',
    deliveryMinutes: 35,
    rating: 4.9,
    reviewsCount: 520,
    spiceLevel: 'medium',
    badgeClass: 'dish-badge--yellow',
    badgeIcon: 'outdoor_grill',
    badgeText: 'Charcoal Smoke',
    matchBaseScore: 95,
  },
  {
    id: 'animal-fries-mess',
    title: 'Animal Fries Mess',
    restaurant: 'Late Night Crave • Bahadurabad',
    locality: 'Bahadurabad',
    price: 590,
    image: resolveAssetPath('Animal Fries Mess.jpg'),
    category: 'midnight',
    mood: 'midnight',
    deliveryTime: '15-20',
    deliveryMinutes: 18,
    rating: 4.6,
    reviewsCount: 312,
    spiceLevel: 'medium',
    badgeClass: 'dish-badge--green',
    badgeIcon: 'nightlight',
    badgeText: 'Midnight Hit',
    matchBaseScore: 93,
  },
  {
    id: 'shahi-dum-biryani',
    title: 'Shahi Dum Biryani',
    restaurant: 'Handi Dum King • PECHS',
    locality: 'PECHS',
    price: 850,
    image: resolveAssetPath('Shahi Dum Biryani.jpg'),
    category: 'desi',
    mood: 'desi',
    deliveryTime: '25-35',
    deliveryMinutes: 25,
    rating: 4.8,
    reviewsCount: 640,
    spiceLevel: 'spicy',
    badgeClass: 'dish-badge--bestseller',
    badgeIcon: 'bolt',
    badgeText: 'Bestseller',
    matchBaseScore: 95,
  },
  {
    id: 'molten-lava-cake',
    title: 'Molten Lava Cake',
    restaurant: 'Sweet Escape • SMCHS',
    locality: 'SMCHS',
    price: 490,
    image: resolveAssetPath('Molten Lava Cake.jpg'),
    category: 'sweet',
    mood: 'sweet',
    deliveryTime: '15-25',
    deliveryMinutes: 20,
    rating: 4.9,
    reviewsCount: 275,
    spiceLevel: 'mild',
    badgeClass: 'dish-badge--bestseller',
    badgeIcon: 'bolt',
    badgeText: 'Bestseller',
    matchBaseScore: 98,
  },
];

const WHEEL_SLICES = [
  { title: 'Shahi Biryani', color: '#ff6b35', text: '#ffffff', dishId: 'shahi-dum-biryani-sp' },
  { title: 'Smash Burger', color: '#fdc656', text: '#593000', dishId: 'smashed-double-burger' },
  { title: 'Chicken Karahi', color: '#ab3500', text: '#ffffff', dishId: 'chicken-karahi' },
  { title: 'Animal Fries', color: '#51ab74', text: '#ffffff', dishId: 'animal-fries-mess' },
  { title: 'Seekh Platter', color: '#8f2c00', text: '#ffffff', dishId: 'seekh-malai-platter' },
  { title: 'Molten Cake', color: '#ff8f63', text: '#ffffff', dishId: 'molten-lava-cake' },
];

const MOOD_CARDS = [
  {
    value: 'desi',
    icon: 'soup_kitchen',
    title: 'Desi Handi & Biryani',
    sub: 'Dum Pukht biryani, spicy chicken karahi & tandoori naan',
  },
  {
    value: 'fastfood',
    icon: 'lunch_dining',
    title: 'Smash Burgers & Fast Food',
    sub: 'Double smashed beef, melted cheddar & crispy fries',
  },
  {
    value: 'bbq',
    icon: 'outdoor_grill',
    title: 'Charcoal BBQ & Platters',
    sub: 'Smoky seekh kababs, creamy malai boti & mint chutney',
  },
  {
    value: 'midnight',
    icon: 'nightlight',
    title: 'Midnight Loaded Bites',
    sub: 'Cheesy animal fries, spicy zinger roll & hot dips',
  },
  {
    value: 'sweet',
    icon: 'cake',
    title: 'Sweet Tooth & Dessert',
    sub: 'Gooey molten lava cake, gulab jamun & shakes',
  },
  {
    value: 'light',
    icon: 'eco',
    title: 'Light & High Protein',
    sub: 'Grilled chicken breast bowls, fresh salads & soups',
  },
];

const SPEED_CARDS = [
  {
    value: 'urgent',
    icon: 'bolt',
    title: 'Starving! Under 20 Mins',
    sub: 'Fastest express kitchens already prepped near your location',
  },
  {
    value: 'normal',
    icon: 'schedule',
    title: 'Standard (30–40 Mins)',
    sub: 'Made fresh to order with proper simmering and dum time',
  },
  {
    value: 'feast',
    icon: 'diversity_3',
    title: 'Family Feast / Planning Ahead',
    sub: 'Multi-item large spreads with generous portion servings',
  },
];

const SPICE_CARDS = [
  {
    value: 'mild',
    icon: 'spa',
    title: 'Mild & Gentle',
    sub: 'Subtle aroma, balanced black pepper and cream',
  },
  {
    value: 'spicy',
    icon: 'whatshot',
    title: 'Teekha Karachi Spicy',
    sub: 'Authentic Karachi red masala & fresh green chili kick',
  },
  {
    value: 'medium',
    icon: 'tune',
    title: 'Medium Balanced',
    sub: 'The classic crowd-pleaser for everybody',
  },
];

const BUDGET_PRESETS = [
  { value: 500, label: 'Under Rs. 500 (Bachaat)' },
  { value: 850, label: 'Rs. 850 (Single Biryani)' },
  { value: 1200, label: 'Rs. 1,200 (Everyday Best)' },
  { value: 2000, label: 'Rs. 2,000+ (Duo / Treat)' },
];

const FILTER_PILLS = [
  { id: 'all', icon: 'dashboard', label: 'All Matches' },
  { id: 'desi', icon: 'soup_kitchen', label: 'Desi Handi & Biryani' },
  { id: 'fastfood', icon: 'lunch_dining', label: 'Smash Burgers' },
  { id: 'bbq', icon: 'outdoor_grill', label: 'BBQ Platters' },
  { id: 'midnight', icon: 'nightlight', label: 'Midnight Bites' },
  { id: 'sweet', icon: 'cake', label: 'Sweet Desserts' },
];

const MATCHING_PHRASES = [
  'Checking Dum Biryani pots in Clifton & PECHS…',
  'Checking sizzling smash burger grills in Gulshan…',
  'Matching spice levels with Karachi highway dera kitchens…',
  'Curating your top dishes within budget…',
];

function getFmmBadgeSvg(iconName) {
  switch (iconName) {
    case 'whatshot':
      return (
        <svg className="badge-svg" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.61 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z" />
        </svg>
      );
    case 'local_shipping':
      return (
        <svg className="badge-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="1" y="3" width="15" height="13" strokeWidth="2" rx="2" />
          <polygon points="16 8 20 8 23 11 23 16 16 16" strokeWidth="2" />
          <circle cx="5.5" cy="18.5" r="2.5" strokeWidth="2" />
          <circle cx="18.5" cy="18.5" r="2.5" strokeWidth="2" />
        </svg>
      );
    case 'local_offer':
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
    case 'outdoor_grill':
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
    case 'nightlight':
      return (
        <svg className="badge-svg" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.3 2a10 10 0 00-1.9 19.8 10 10 0 009.6-9.6A10 10 0 0112.3 2z" />
        </svg>
      );
    default:
      return (
        <svg className="badge-svg" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M11 21h-1l1-7H7.5c-.88 0-.33-.75-.31-.78C8.48 10.94 10.42 7.54 13 3h1l-1 7h3.5c.49 0 .56.33.47.51l-6 10.49z" />
        </svg>
      );
  }
}

export default function FindMyMealPage() {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { openModal } = useModal();
  const { showToast } = useToast();

  // Mode & Wizard State
  const [currentMode, setCurrentMode] = useState('wizard');
  const [currentStep, setCurrentStep] = useState(1);
  const [wizardPrefs, setWizardPrefs] = useState({
    mood: 'desi',
    budget: 1200,
    speed: 'normal',
    spice: 'spicy',
  });
  const [isMatching, setIsMatching] = useState(false);
  const [matchingPhraseIdx, setMatchingPhraseIdx] = useState(0);

  // Wheel State
  const [isSpinning, setIsSpinning] = useState(false);
  const [wheelWinner, setWheelWinner] = useState(null);
  const wheelCanvasRef = useRef(null);
  const wheelAngleRef = useRef(0);
  const wheelRafRef = useRef(null);

  // Results Filter State
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('match');
  const [showBackToTop, setShowBackToTop] = useState(false);

  const matchingTimersRef = useRef({ interval: null, timeout: null });

  useEffect(() => {
    document.title = 'KhaLo — Find My Meal';
  }, []);

  useEffect(() => {
    const timers = matchingTimersRef.current;
    function handleScroll() {
      setShowBackToTop(window.scrollY > 400);
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (wheelRafRef.current) cancelAnimationFrame(wheelRafRef.current);
      if (timers.interval) clearInterval(timers.interval);
      if (timers.timeout) clearTimeout(timers.timeout);
    };
  }, []);

  // Draw Canvas Wheel
  const drawWheel = useCallback(() => {
    const canvas = wheelCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const radius = width / 2;
    const sliceAngle = (2 * Math.PI) / WHEEL_SLICES.length;
    const currentAngle = wheelAngleRef.current;

    ctx.clearRect(0, 0, width, height);

    WHEEL_SLICES.forEach((slice, i) => {
      const startAngle = currentAngle + i * sliceAngle;
      const endAngle = startAngle + sliceAngle;

      ctx.beginPath();
      ctx.moveTo(radius, radius);
      ctx.arc(radius, radius, radius - 6, startAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = slice.color;
      ctx.fill();

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.save();
      ctx.translate(radius, radius);
      ctx.rotate(startAngle + sliceAngle / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = slice.text;
      ctx.font = 'bold 15px Inter, sans-serif';
      ctx.fillText(slice.title, radius - 24, 5);
      ctx.restore();
    });
  }, []);

  useEffect(() => {
    drawWheel();
  }, [currentMode, drawWheel]);

  const resolveWheelWinner = useCallback(() => {
    const sliceAngle = (2 * Math.PI) / WHEEL_SLICES.length;
    const normalizedAngle =
      ((wheelAngleRef.current % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
    const topPointerAngle = ((3 * Math.PI) / 2 - normalizedAngle + 2 * Math.PI) % (2 * Math.PI);
    const winningIndex = Math.floor(topPointerAngle / sliceAngle) % WHEEL_SLICES.length;
    const winningSlice = WHEEL_SLICES[winningIndex];
    const winningDish = DISHES_DB.find((d) => d.id === winningSlice.dishId) || DISHES_DB[0];

    setWheelWinner(winningDish);
    showToast(`The Craving Wheel picked: ${winningDish.title}!`, 'auto_awesome');
  }, [showToast]);

  const handleSpinWheel = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setWheelWinner(null);

    const spinRotations = 5 + Math.random() * 4;
    const extraDegrees = Math.random() * 360;
    const totalRotationRad = spinRotations * 2 * Math.PI + (extraDegrees * Math.PI) / 180;
    const duration = 4000;
    const startTime = performance.now();
    const initialAngle = wheelAngleRef.current;

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function animate(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutCubic(progress);

      wheelAngleRef.current = initialAngle + totalRotationRad * easedProgress;
      drawWheel();

      if (progress < 1) {
        wheelRafRef.current = requestAnimationFrame(animate);
      } else {
        setIsSpinning(false);
        resolveWheelWinner();
      }
    }

    wheelRafRef.current = requestAnimationFrame(animate);
  };

  const runMatchingSimulation = () => {
    setIsMatching(true);
    setMatchingPhraseIdx(0);

    if (matchingTimersRef.current.interval) clearInterval(matchingTimersRef.current.interval);
    if (matchingTimersRef.current.timeout) clearTimeout(matchingTimersRef.current.timeout);

    matchingTimersRef.current.interval = setInterval(() => {
      setMatchingPhraseIdx((prev) => (prev + 1 < MATCHING_PHRASES.length ? prev + 1 : prev));
    }, 450);

    matchingTimersRef.current.timeout = setTimeout(() => {
      if (matchingTimersRef.current.interval) clearInterval(matchingTimersRef.current.interval);
      setIsMatching(false);
      setActiveCategoryFilter(wizardPrefs.mood);
      document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 1800);
  };

  const handleModeChange = (mode) => {
    setCurrentMode(mode);
    if (mode === 'matrix') {
      document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const calculateDishMatch = useCallback(
    (dish) => {
      let score = dish.matchBaseScore;
      if (dish.mood === wizardPrefs.mood) score += 2;
      else score -= 7;

      if (dish.price <= wizardPrefs.budget) score += 3;
      else {
        const overBy = dish.price - wizardPrefs.budget;
        score -= Math.min(Math.floor(overBy / 80), 12);
      }

      if (wizardPrefs.speed === 'urgent') {
        if (dish.deliveryMinutes <= 20) score += 4;
        else score -= 5;
      }

      if (dish.spiceLevel === wizardPrefs.spice) score += 2;
      return Math.min(Math.max(score, 78), 99);
    },
    [wizardPrefs]
  );

  const filteredDishes = useMemo(() => {
    let list = [...DISHES_DB];

    if (activeCategoryFilter !== 'all') {
      list = list.filter(
        (d) => d.category === activeCategoryFilter || d.mood === activeCategoryFilter
      );
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (d) => d.title.toLowerCase().includes(q) || d.restaurant.toLowerCase().includes(q)
      );
    }

    list = list.map((d) => ({
      ...d,
      calculatedMatch: calculateDishMatch(d),
    }));

    if (sortBy === 'match') {
      list.sort((a, b) => b.calculatedMatch - a.calculatedMatch);
    } else if (sortBy === 'price-low') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'speed') {
      list.sort((a, b) => a.deliveryMinutes - b.deliveryMinutes);
    }

    return list;
  }, [activeCategoryFilter, searchQuery, sortBy, calculateDishMatch]);

  const handleToggleFav = (e, dish) => {
    e.stopPropagation();
    const btn = e.currentTarget;
    btn.classList.add('pop');
    setTimeout(() => btn.classList.remove('pop'), 400);

    const added = toggleFavorite(dish.id, dish);
    if (added) {
      showToast({
        type: 'favorite',
        title: dish.title,
        desc: 'Added to your favorites wishlist • View in Saved Dishes',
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

  const budgetTierLabel =
    wizardPrefs.budget < 600
      ? 'Pocket Friendly (Bachaat)'
      : wizardPrefs.budget <= 1200
        ? 'Karachi Sweet Spot'
        : wizardPrefs.budget <= 1800
          ? 'Treat Yourself'
          : 'Grand Feast / Party';

  const stepperProgress = ((currentStep - 1) / 3) * 100;

  return (
    <>
      <main className="fmm-page-main">
        {/* HERO SECTION & MODE SELECTOR */}
        <section className="fmm-hero">
          <div className="fmm-hero-bg-blob blob-1" aria-hidden="true"></div>
          <div className="fmm-hero-bg-blob blob-2" aria-hidden="true"></div>

          <div className="container">
            <div className="fmm-hero-content">
              <div className="fmm-eyebrow">
                <span className="material-symbols-outlined fmm-eyebrow-icon" aria-hidden="true">
                  restaurant
                </span>
                <span>Aaj Kya Khaana Hai? Karachi’s Meal Matcher</span>
              </div>

              <h1 className="fmm-title">
                Can’t Decide What to Eat? <br />
                <span className="fmm-title-highlight">We’ll match your craving in 30 seconds.</span>
              </h1>

              <p className="fmm-subtitle">
                Skip the endless menu scrolling. Tell KhaLo your mood, your budget, and how soon you need it. We’ll
                match you with top-rated dishes freshly cooked near you.
              </p>

              <div className="mode-tabs" role="tablist" aria-label="Matcher Mode">
                <button
                  className={`mode-tab${currentMode === 'wizard' ? ' active' : ''}`}
                  data-mode="wizard"
                  role="tab"
                  aria-selected={currentMode === 'wizard'}
                  type="button"
                  id="tab-wizard"
                  onClick={() => handleModeChange('wizard')}
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    psychology_alt
                  </span>
                  <span>Decision Wizard</span>
                </button>
                <button
                  className={`mode-tab${currentMode === 'wheel' ? ' active' : ''}`}
                  data-mode="wheel"
                  role="tab"
                  aria-selected={currentMode === 'wheel'}
                  type="button"
                  id="tab-wheel"
                  onClick={() => handleModeChange('wheel')}
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    casino
                  </span>
                  <span>Craving Wheel (Spin!)</span>
                </button>
                <button
                  className={`mode-tab${currentMode === 'matrix' ? ' active' : ''}`}
                  data-mode="matrix"
                  role="tab"
                  aria-selected={currentMode === 'matrix'}
                  type="button"
                  id="tab-matrix"
                  onClick={() => handleModeChange('matrix')}
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    tune
                  </span>
                  <span>Live Matrix</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* MODE 1: STEP-BY-STEP DECISION WIZARD */}
        <section
          className="wizard-section"
          id="wizard-section"
          aria-label="Step by step decision matcher"
          style={{ display: currentMode === 'wizard' ? 'block' : 'none' }}
        >
          <div className="container">
            {!isMatching ? (
              <div className="wizard-card" id="wizard-card">
                <div className="stepper-header">
                  <div className="stepper-steps">
                    <div className="stepper-track-bg" aria-hidden="true"></div>
                    <div
                      className="stepper-track-fill"
                      id="stepper-track-fill"
                      aria-hidden="true"
                      style={{ width: `${stepperProgress}%` }}
                    ></div>

                    {[
                      { step: 1, label: 'Craving Vibe', aria: 'Step 1: Mood' },
                      { step: 2, label: 'Budget', aria: 'Step 2: Budget' },
                      { step: 3, label: 'Speed', aria: 'Step 3: Speed & Hunger' },
                      { step: 4, label: 'Spice & Perks', aria: 'Step 4: Spice & Perks' },
                    ].map((node) => {
                      const cls =
                        node.step === currentStep
                          ? 'active'
                          : node.step < currentStep
                            ? 'completed'
                            : '';
                      return (
                        <button
                          key={node.step}
                          className={`step-node ${cls}`}
                          data-step={node.step}
                          type="button"
                          aria-label={node.aria}
                          onClick={() => setCurrentStep(node.step)}
                        >
                          <span className="step-bubble">{node.step}</span>
                          <span className="step-label">{node.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* STEP 1 */}
                <div className={`wizard-step${currentStep === 1 ? ' active' : ''}`} data-step-view="1">
                  <div className="step-title-wrap">
                    <span className="step-eyebrow">Question 1 of 4</span>
                    <h2 className="step-heading">What kind of food are you craving right now?</h2>
                    <p className="step-desc">Pick the flavor profile that makes your mouth water today.</p>
                  </div>

                  <div className="options-grid">
                    {MOOD_CARDS.map((card) => (
                      <div
                        key={card.value}
                        className={`option-card${wizardPrefs.mood === card.value ? ' selected' : ''}`}
                        onClick={() => setWizardPrefs((prev) => ({ ...prev, mood: card.value }))}
                      >
                        <div className="option-card-icon">
                          <span className="material-symbols-outlined">{card.icon}</span>
                        </div>
                        <div className="option-card-content">
                          <h3 className="option-card-title">{card.title}</h3>
                          <p className="option-card-sub">{card.sub}</p>
                        </div>
                        <span className="option-check" aria-hidden="true">
                          <span className="material-symbols-outlined">check</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* STEP 2 */}
                <div className={`wizard-step${currentStep === 2 ? ' active' : ''}`} data-step-view="2">
                  <div className="step-title-wrap">
                    <span className="step-eyebrow">Question 2 of 4</span>
                    <h2 className="step-heading">What’s your budget per person?</h2>
                    <p className="step-desc">
                      We’ll keep your matches strictly within your wallet&apos;s comfort zone.
                    </p>
                  </div>

                  <div className="budget-slider-box">
                    <div className="budget-display">
                      <span className="budget-currency">Rs.</span>
                      <span className="budget-val" id="budget-val-display">
                        {Number(wizardPrefs.budget).toLocaleString()}
                      </span>
                      <span className="budget-tier-tag" id="budget-tier-tag">
                        {budgetTierLabel}
                      </span>
                    </div>

                    <input
                      type="range"
                      className="budget-range-input"
                      id="budget-range-input"
                      min="300"
                      max="2500"
                      step="50"
                      value={wizardPrefs.budget}
                      aria-label="Max budget in PKR"
                      onChange={(e) =>
                        setWizardPrefs((prev) => ({
                          ...prev,
                          budget: parseInt(e.target.value, 10),
                        }))
                      }
                    />

                    <div className="budget-ticks">
                      <span>Rs. 300 (Budget)</span>
                      <span>Rs. 1,000 (Popular)</span>
                      <span>Rs. 1,800 (Premium)</span>
                      <span>Rs. 2,500+ (Feast)</span>
                    </div>

                    <div className="budget-presets">
                      {BUDGET_PRESETS.map((preset) => (
                        <button
                          key={preset.value}
                          type="button"
                          className={`preset-chip${wizardPrefs.budget === preset.value ? ' active' : ''}`}
                          onClick={() =>
                            setWizardPrefs((prev) => ({ ...prev, budget: preset.value }))
                          }
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* STEP 3 */}
                <div className={`wizard-step${currentStep === 3 ? ' active' : ''}`} data-step-view="3">
                  <div className="step-title-wrap">
                    <span className="step-eyebrow">Question 3 of 4</span>
                    <h2 className="step-heading">How hungry are you &amp; when do you need it?</h2>
                    <p className="step-desc">
                      Pick delivery priority so you never have to wait with an empty stomach.
                    </p>
                  </div>

                  <div className="options-grid">
                    {SPEED_CARDS.map((card) => (
                      <div
                        key={card.value}
                        className={`option-card${wizardPrefs.speed === card.value ? ' selected' : ''}`}
                        onClick={() => setWizardPrefs((prev) => ({ ...prev, speed: card.value }))}
                      >
                        <div className="option-card-icon">
                          <span className="material-symbols-outlined">{card.icon}</span>
                        </div>
                        <div className="option-card-content">
                          <h3 className="option-card-title">{card.title}</h3>
                          <p className="option-card-sub">{card.sub}</p>
                        </div>
                        <span className="option-check" aria-hidden="true">
                          <span className="material-symbols-outlined">check</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* STEP 4 */}
                <div className={`wizard-step${currentStep === 4 ? ' active' : ''}`} data-step-view="4">
                  <div className="step-title-wrap">
                    <span className="step-eyebrow">Question 4 of 4</span>
                    <h2 className="step-heading">Customize spice and dietary vibe</h2>
                    <p className="step-desc">How spicy do you like your food cooked?</p>
                  </div>

                  <div className="options-grid">
                    {SPICE_CARDS.map((card) => (
                      <div
                        key={card.value}
                        className={`option-card${wizardPrefs.spice === card.value ? ' selected' : ''}`}
                        onClick={() => setWizardPrefs((prev) => ({ ...prev, spice: card.value }))}
                      >
                        <div className="option-card-icon">
                          <span className="material-symbols-outlined">{card.icon}</span>
                        </div>
                        <div className="option-card-content">
                          <h3 className="option-card-title">{card.title}</h3>
                          <p className="option-card-sub">{card.sub}</p>
                        </div>
                        <span className="option-check" aria-hidden="true">
                          <span className="material-symbols-outlined">check</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="wizard-actions">
                  <button
                    type="button"
                    className="btn-secondary"
                    id="wizard-prev-btn"
                    disabled={currentStep === 1}
                    onClick={() => setCurrentStep((prev) => (prev > 1 ? prev - 1 : 1))}
                  >
                    <span className="material-symbols-outlined">arrow_back</span>
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    className="btn-primary"
                    id="wizard-next-btn"
                    onClick={() => {
                      if (currentStep < 4) {
                        setCurrentStep((prev) => prev + 1);
                      } else {
                        runMatchingSimulation();
                      }
                    }}
                  >
                    <span>{currentStep === 4 ? 'Find My Meal' : 'Continue'}</span>
                    <span className="material-symbols-outlined">
                      {currentStep === 4 ? 'auto_awesome' : 'arrow_forward'}
                    </span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="matching-overlay" id="matching-overlay" style={{ display: 'block' }}>
                <div className="matching-spinner-wrap">
                  <div className="matching-spinner-ring"></div>
                  <span className="material-symbols-outlined matching-icon-center">soup_kitchen</span>
                </div>
                <h3 className="matching-status-title">KhaLo is matching your perfect meal…</h3>
                <p className="matching-status-sub" id="matching-status-sub">
                  {MATCHING_PHRASES[matchingPhraseIdx]}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* MODE 2: CRAVING WHEEL */}
        <section
          className="wheel-section"
          id="wheel-section"
          aria-label="Spin the craving wheel"
          style={{ display: currentMode === 'wheel' ? 'block' : 'none' }}
        >
          <div className="container">
            <div className="wheel-card">
              <div className="wheel-layout">
                <div className="wheel-canvas-container">
                  <div className="wheel-pointer" aria-hidden="true"></div>
                  <canvas
                    ref={wheelCanvasRef}
                    id="wheel-canvas"
                    width="340"
                    height="340"
                    role="img"
                    aria-label="Interactive Food Roulette Wheel"
                  ></canvas>
                  <div className="wheel-center-hub" aria-hidden="true">
                    <img src={resolveAssetPath('khalo_logo_clean.png')} alt="KhaLo" />
                  </div>
                </div>

                <div className="wheel-info-side">
                  <span className="wheel-badge">
                    <span className="material-symbols-outlined">casino</span>
                    Zero Decision Fatigue
                  </span>
                  <h2 className="wheel-title">Spin the Karachi Craving Wheel!</h2>
                  <p className="wheel-desc">
                    Can&apos;t decide between a Biryani, a Smashed Double Cheese Burger, or Midnight Animal Fries? Let
                    fate and KhaLo choose what you eat tonight!
                  </p>

                  <button
                    className="wheel-spin-btn"
                    id="spin-wheel-btn"
                    type="button"
                    disabled={isSpinning}
                    onClick={handleSpinWheel}
                  >
                    <span className="material-symbols-outlined">sync</span>
                    <span>SPIN THE WHEEL</span>
                  </button>

                  {wheelWinner && (
                    <div className="wheel-result-box" id="wheel-result-box" style={{ display: 'block' }}>
                      <div className="wheel-result-inner">
                        <img
                          src={wheelWinner.image}
                          alt={wheelWinner.title}
                          className="wheel-result-img"
                          id="wheel-result-img"
                        />
                        <div style={{ flex: 1 }}>
                          <div className="wheel-result-name" id="wheel-result-name">
                            {wheelWinner.title}
                          </div>
                          <div className="wheel-result-sub" id="wheel-result-sub">
                            Rs. {wheelWinner.price} • {wheelWinner.restaurant}
                          </div>
                        </div>
                        <button
                          className="btn-primary"
                          id="wheel-match-now-btn"
                          type="button"
                          style={{ padding: '0.6rem 1.1rem', fontSize: '0.85rem' }}
                          onClick={() => {
                            setActiveCategoryFilter(wheelWinner.category);
                            document
                              .getElementById('results-section')
                              ?.scrollIntoView({ behavior: 'smooth' });
                          }}
                        >
                          <span>View Dish</span>
                          <span className="material-symbols-outlined">arrow_forward</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* RESULTS SECTION & LIVE FILTER MATRIX */}
        <section className="results-section" id="results-section">
          <div className="container">
            <div className="results-header-bar">
              <div className="results-heading-group">
                <h2 className="results-title">
                  <span>Your Matched Meals</span>
                  <span className="results-count-badge" id="results-count-badge">
                    {filteredDishes.length} Dishes Found
                  </span>
                </h2>
                <p className="results-subtext" id="results-subtext">
                  Ranked by match % according to your taste profile, speed &amp; budget in Karachi.
                </p>
              </div>

              <div className="results-controls">
                <div className="results-search-wrap">
                  <span className="material-symbols-outlined results-search-icon" aria-hidden="true">
                    search
                  </span>
                  <input
                    type="search"
                    className="results-search-input"
                    id="results-search-input"
                    placeholder="Search biryani, burger, karahi..."
                    aria-label="Search matched dishes"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                <div className="sort-select-wrap">
                  <select
                    className="sort-select"
                    id="results-sort-select"
                    aria-label="Sort dishes"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="match">Highest Match %</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Top Rated (Stars)</option>
                    <option value="speed">Fastest Delivery</option>
                  </select>
                  <span className="material-symbols-outlined sort-chevron" aria-hidden="true">
                    expand_more
                  </span>
                </div>
              </div>
            </div>

            <div className="filter-pills-strip" role="group" aria-label="Filter dishes by craving">
              {FILTER_PILLS.map((pill) => (
                <button
                  key={pill.id}
                  className={`filter-pill${activeCategoryFilter === pill.id ? ' active' : ''}`}
                  data-category={pill.id}
                  type="button"
                  onClick={() => setActiveCategoryFilter(pill.id)}
                >
                  <span className="material-symbols-outlined filter-pill-icon" aria-hidden="true">
                    {pill.icon}
                  </span>
                  <span>{pill.label}</span>
                </button>
              ))}
            </div>

            <div className="dish-grid" id="dishes-grid">
              {filteredDishes.length === 0 ? (
                <div className="empty-results">
                  <span className="material-symbols-outlined empty-results-icon">search_off</span>
                  <h3 className="empty-results-title">No dishes matched your exact filters</h3>
                  <p className="empty-results-sub">
                    Try broadening your budget slider, resetting the category tag, or checking other delicious Karachi
                    vibes.
                  </p>
                  <button
                    className="btn-primary"
                    id="reset-filters-btn"
                    type="button"
                    onClick={() => {
                      setActiveCategoryFilter('all');
                      setSearchQuery('');
                    }}
                  >
                    <span>Reset All Filters</span>
                    <span className="material-symbols-outlined">restart_alt</span>
                  </button>
                </div>
              ) : (
                filteredDishes.map((dish) => {
                  const fav = isFavorite(dish.id);
                  return (
                    <article className="dish-card" key={dish.id} data-dish-id={dish.id}>
                      <div className="dish-img-wrap">
                        <img src={dish.image} alt={dish.title} className="dish-img" loading="lazy" />
                        <button
                          className={`fav-toggle${fav ? ' is-active' : ''}`}
                          aria-label="Save to favorites"
                          type="button"
                          data-dish-id={dish.id}
                          data-fav-id={dish.id}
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
                        <span className={`dish-badge ${dish.badgeClass}`}>
                          {getFmmBadgeSvg(dish.badgeIcon)}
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
                              <span>{dish.deliveryTime} mins</span>
                            </span>
                            <span className="dish-price">Rs. {dish.price.toLocaleString()}</span>
                          </div>
                          <button
                            className="btn-add"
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

        {/* WHY FIND MY MEAL WORKS */}
        <section className="why-section">
          <div className="container">
            <div className="why-header">
              <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-title)' }}>
                Why Use KhaLo’s Meal Matcher?
              </h2>
              <p style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>
                Say goodbye to 45 minutes of debating &quot;Aaj Kya Khaana Hai?&quot; with friends and family.
              </p>
            </div>

            <div className="why-grid">
              <div className="why-card">
                <div className="why-icon-wrap">
                  <span className="material-symbols-outlined">timer_3</span>
                </div>
                <h3 className="why-card-title">Decided in 30 Seconds</h3>
                <p className="why-card-desc">
                  Direct match filters thousands of Karachi options down to the 3-5 best dishes prepared right now.
                </p>
              </div>

              <div className="why-card">
                <div className="why-icon-wrap">
                  <span className="material-symbols-outlined">savings</span>
                </div>
                <h3 className="why-card-title">Strict Budget Lock</h3>
                <p className="why-card-desc">
                  Set your pocket limit in rupees. We guarantee only meals that stay squarely inside what you want to
                  spend.
                </p>
              </div>

              <div className="why-card">
                <div className="why-icon-wrap">
                  <span className="material-symbols-outlined">verified</span>
                </div>
                <h3 className="why-card-title">Vetted Karachi Kitchens</h3>
                <p className="why-card-desc">
                  Every restaurant is verified for cleanliness and piping hot temperature on arrival.
                </p>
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
