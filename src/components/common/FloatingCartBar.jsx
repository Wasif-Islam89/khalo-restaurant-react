import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

export default function FloatingCartBar() {
  const { totalItems, subtotal } = useCart();
  const isVisible = totalItems > 0;

  return (
    <aside
      className={`floating-cart-bar${isVisible ? ' is-visible' : ''}`}
      id="floating-cart-bar"
      aria-label="Cart Overview"
    >
      <div className="floating-cart-info">
        <span className="floating-cart-badge" id="floating-cart-badge">
          {totalItems} {totalItems === 1 ? 'item' : 'items'}
        </span>
        <span className="floating-cart-text">Total:</span>
        <span className="floating-cart-price" id="floating-cart-price">
          Rs. {subtotal.toLocaleString()}
        </span>
      </div>
      <Link to="/cart" className="floating-cart-btn">
        <span>View Items</span>
        <svg
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
          style={{ width: '15px', height: '15px' }}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.5"
            d="M14 5l7 7m0 0l-7 7m7-7H3"
          />
        </svg>
      </Link>
    </aside>
  );
}
