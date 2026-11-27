import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { useModal } from '../context/ModalContext';
import { useToast } from '../context/ToastContext';
import { HOME_QUICK_VIEW_CATALOG, MENU_DISHES } from '../data/catalog';
import '../styles/pages/favorites.css';
import { resolveAssetPath } from '../utils/assetPath';

function renderBadgeSvg(iconName) {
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

function resolveFavoriteDish(id, favoritesMeta) {
  const cachedMeta = favoritesMeta?.[id];
  const menuDish = MENU_DISHES.find((d) => d.id === id);
  const homeDish = HOME_QUICK_VIEW_CATALOG[id];
  const catalogDish = menuDish || homeDish;

  if (catalogDish && cachedMeta) {
    return {
      ...catalogDish,
      ...cachedMeta,
      id,
      title: cachedMeta.title || catalogDish.title,
      price: typeof cachedMeta.price === 'number' ? cachedMeta.price : catalogDish.price,
      image: resolveAssetPath(cachedMeta.image || catalogDish.image),
      restaurant: cachedMeta.restaurant || 'KhaLo Kitchen • Karachi',
      deliveryTime: cachedMeta.deliveryTime || '25-35',
      rating: cachedMeta.rating || catalogDish.rating || 4.9,
      reviewsCount: cachedMeta.reviewsCount || catalogDish.reviews || 420,
      badgeClass: cachedMeta.badgeClass || 'dish-badge--bestseller',
      badgeIcon: cachedMeta.badgeIcon || 'bolt',
      badgeText: cachedMeta.badgeText || 'Saved',
    };
  }

  if (catalogDish) {
    return {
      ...catalogDish,
      id,
      image: resolveAssetPath(catalogDish.image),
      restaurant: 'KhaLo Kitchen • Karachi',
      deliveryTime: (catalogDish.prepTime || '25-35').replace(/\s*mins?/i, ''),
      rating: catalogDish.rating || 4.9,
      reviewsCount: catalogDish.reviews || 420,
      badgeClass: 'dish-badge--bestseller',
      badgeIcon: 'bolt',
      badgeText: 'Bestseller',
    };
  }

  if (cachedMeta && cachedMeta.title) {
    return {
      id,
      title: cachedMeta.title,
      restaurant: cachedMeta.restaurant || 'KhaLo Kitchen • Karachi',
      price: typeof cachedMeta.price === 'number' ? cachedMeta.price : parseInt(cachedMeta.price, 10) || 850,
      image: resolveAssetPath(cachedMeta.image || 'Shahi Dum Biryani.jpg'),
      deliveryTime: cachedMeta.deliveryTime || '25-35',
      rating: cachedMeta.rating || 4.9,
      reviewsCount: cachedMeta.reviewsCount || 420,
      badgeClass: cachedMeta.badgeClass || 'dish-badge--bestseller',
      badgeIcon: cachedMeta.badgeIcon || 'bolt',
      badgeText: cachedMeta.badgeText || 'Saved Favorite',
    };
  }

  const formattedTitle = String(id)
    .replace(/^(deal|spec|dish)-/i, '')
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  return {
    id,
    title: formattedTitle || 'Karachi Special Dish',
    restaurant: 'KhaLo Kitchen • Karachi',
    price: 850,
    image: resolveAssetPath('Shahi Dum Biryani.jpg'),
    deliveryTime: '25-35',
    rating: 4.8,
    reviewsCount: 380,
    badgeClass: 'dish-badge--bestseller',
    badgeIcon: 'bolt',
    badgeText: 'Saved Favorite',
  };
}

export default function FavoritesPage() {
  const { favorites, favoritesMeta, removeFavorite } = useFavorites();
  const { openModal } = useModal();
  const { showToast } = useToast();

  useEffect(() => {
    document.title = 'KhaLo — Saved Favorites';
  }, []);

  const matchedDishes = useMemo(
    () => favorites.map((id) => resolveFavoriteDish(id, favoritesMeta)),
    [favorites, favoritesMeta]
  );

  const favCount = matchedDishes.length;

  const handleRemoveFavorite = (e, dish) => {
    e.stopPropagation();
    removeFavorite(dish.id);
    showToast({
      type: 'unfavorite',
      title: dish.title,
      desc: 'Dish removed from your saved favorites',
      icon: 'favorite_border',
    });
  };

  return (
    <main className="favorites-page-main">
      <div className="container">
        <div className="favorites-page-header">
          <h1 className="favorites-page-title">
            <span>Saved &amp; Liked Dishes</span>
            <span className="fav-count-badge" id="fav-count-badge">
              {favCount} {favCount === 1 ? 'Dish' : 'Dishes'}
            </span>
          </h1>
          <p className="favorites-page-sub">
            Quickly re-order the dishes you love or add them to your cart in one tap.
          </p>
        </div>

        {favCount > 0 ? (
          <div className="dish-grid" id="fav-dishes-grid">
            {matchedDishes.map((dish) => (
              <article className="dish-card" key={dish.id} data-dish-id={dish.id}>
                <div
                  className="dish-img-wrap"
                  style={{ cursor: 'pointer' }}
                  onClick={() => openModal(dish)}
                >
                  <img src={dish.image} alt={dish.title} className="dish-img" loading="lazy" />
                  <button
                    className="fav-toggle is-active"
                    aria-label="Remove from favorites"
                    type="button"
                    data-fav-id={dish.id}
                    onClick={(e) => handleRemoveFavorite(e, dish)}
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
                    <h3
                      className="dish-name"
                      title={dish.title}
                      style={{ cursor: 'pointer' }}
                      onClick={() => openModal(dish)}
                    >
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
                      <span className="dish-price">Rs. {Number(dish.price).toLocaleString()}</span>
                    </div>

                    <button
                      className="btn-add"
                      type="button"
                      onClick={() => openModal(dish)}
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
            ))}
          </div>
        ) : (
          <div className="favorites-empty-state" id="fav-empty-state">
            <span className="material-symbols-outlined favorites-empty-icon">favorite_border</span>
            <h2 className="favorites-empty-title">No Saved Dishes Yet</h2>
            <p className="favorites-empty-desc">
              Whenever you spot a dish you love, tap the heart icon to save it here for fast re-ordering.
            </p>
            <div className="favorites-empty-actions">
              <Link to="/find-my-meal" className="btn-primary">
                <span className="material-symbols-outlined">auto_awesome</span>
                <span>Find My Meal</span>
              </Link>
              <Link to="/home#popular" className="btn-secondary">
                <span>Explore Menu</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
