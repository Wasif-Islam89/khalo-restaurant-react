import { useEffect, useRef, useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useModal } from '../../context/ModalContext';
import { useToast } from '../../context/ToastContext';
import '../../styles/components/quick-view-modal.css';
import { resolveAssetPath } from '../../utils/assetPath';

export default function QuickViewModal() {
  const {
    isOpen,
    selectedDish,
    selectedPortionIndex,
    quantity,
    closeModal,
    setSelectedPortionIndex,
    incrementQty,
    decrementQty,
  } = useModal();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [isAdded, setIsAdded] = useState(false);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    setIsAdded(false);
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, selectedDish]);

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape' && isOpen) {
        closeModal();
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, [isOpen, closeModal]);

  const portions = selectedDish?.portions || [];
  const activePortion = portions.length > 0 ? portions[selectedPortionIndex] || portions[0] : null;
  const displayPrice = activePortion ? activePortion.price : selectedDish?.price || 0;

  const handleAddToCart = () => {
    if (!selectedDish || isAdded) return;

    const targetPrice = activePortion ? activePortion.price : selectedDish.price;
    const targetTitle = activePortion
      ? `${selectedDish.title} (${activePortion.name})`
      : selectedDish.title;
    const targetId = activePortion
      ? `${selectedDish.id}-${activePortion.name.toLowerCase().replace(/\s+/g, '-')}`
      : selectedDish.id;

    addToCart(
      {
        id: targetId,
        title: targetTitle,
        price: targetPrice,
        image: selectedDish.image,
      },
      quantity
    );

    setIsAdded(true);
    showToast({ type: 'cart', title: `${targetTitle} added to cart` });

    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setIsAdded(false);
      closeModal();
    }, 600);
  };

  return (
    <div
      className={`menu-modal-backdrop${isOpen ? ' is-open' : ''}`}
      id="menu-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-dish-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
    >
      <div className="menu-modal-window">
        <button
          type="button"
          className="menu-modal-close-btn"
          id="menu-modal-close-btn"
          aria-label="Close product preview"
          onClick={closeModal}
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        <div className="menu-modal-img-wrap">
          <img
            src={resolveAssetPath(selectedDish?.image)}
            alt={selectedDish?.title || 'Dish Preview'}
            id="modal-dish-img"
            className="menu-modal-img"
          />
        </div>

        <div className="menu-modal-body">
          <div className="menu-modal-header-row">
            <h3 className="menu-modal-title" id="modal-dish-title">
              {selectedDish?.title || 'Dish Title'}
            </h3>
            <div className="menu-modal-price" id="modal-dish-price">
              Rs. {Number(displayPrice).toLocaleString()}
            </div>
          </div>

          <p className="menu-modal-desc" id="modal-dish-desc">
            {selectedDish?.description ||
              'Crafted fresh to order with authentic Karachi spices and premium ingredients.'}
          </p>

          <div className="menu-modal-meta-grid">
            <div className="modal-meta-card">
              <div className="modal-meta-label">Prep Time</div>
              <div className="modal-meta-val" id="modal-dish-time">
                {selectedDish?.prepTime || '25-35 min'}
              </div>
            </div>
            <div className="modal-meta-card">
              <div className="modal-meta-label">Spice Level</div>
              <div className="modal-meta-val" id="modal-dish-spice">
                {selectedDish?.spiceLevel || 'Medium'}
              </div>
            </div>
          </div>

          {portions.length > 0 && (
            <div id="modal-portions-container">
              <div className="menu-modal-section-title">Select Serving Size</div>
              <div className="portion-options-grid">
                {portions.map((portion, idx) => (
                  <div
                    key={portion.name}
                    className={`portion-option-card${idx === selectedPortionIndex ? ' selected' : ''}`}
                    onClick={() => setSelectedPortionIndex(idx)}
                  >
                    <div>
                      <div className="portion-name">{portion.name}</div>
                      <div className="portion-sub">{portion.sub || ''}</div>
                    </div>
                    <div className="portion-price">
                      Rs. {Number(portion.price).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="menu-modal-actions">
            <div
              className="cart-row-qty"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                border: '1.5px solid #eeded5',
                borderRadius: '9999px',
                padding: '0.25rem 0.6rem',
                height: '48px',
              }}
            >
              <button
                type="button"
                className="cart-qty-btn"
                aria-label="Decrease quantity"
                onClick={decrementQty}
                style={{ fontWeight: 800, fontSize: '1.1rem', padding: '0 0.35rem' }}
              >
                −
              </button>
              <span style={{ fontWeight: 800, minWidth: '1.25rem', textAlign: 'center' }}>
                {quantity}
              </span>
              <button
                type="button"
                className="cart-qty-btn"
                aria-label="Increase quantity"
                onClick={incrementQty}
                style={{ fontWeight: 800, fontSize: '1.1rem', padding: '0 0.35rem' }}
              >
                +
              </button>
            </div>

            <button
              type="button"
              className={`modal-add-to-cart-btn${isAdded ? ' is-added' : ''}`}
              id="modal-add-to-cart-btn"
              onClick={handleAddToCart}
            >
              {isAdded ? (
                <>
                  <span>Added</span>
                  <svg
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    style={{ width: '17px', height: '17px' }}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </>
              ) : (
                <>
                  <span>Add to Cart</span>
                  <svg
                    className="btn-cart-svg"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    style={{ width: '17px', height: '17px' }}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
