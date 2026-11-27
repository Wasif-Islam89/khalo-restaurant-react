import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

export default function Toast({ variant = 'app' }) {
  const { toast, isVisible } = useToast();
  const { totalItems } = useCart();

  if (variant === 'auth') {
    const isError = toast?.type === 'error';
    return (
      <div
        className={`auth-toast${isError ? ' toast-error' : ''}${isVisible ? ' is-visible' : ''}`}
        id="auth-toast"
        role="status"
        aria-live="polite"
      >
        <div className="auth-toast-icon" id="toastIcon">
          <i className={`fa-solid ${isError ? 'fa-circle-exclamation' : 'fa-circle-check'}`}></i>
        </div>
        <div>
          <p className="auth-toast-title" id="toastTitle">
            {toast?.title || 'Notice'}
          </p>
          <p className="auth-toast-message" id="toastMessage">
            {toast?.message || ''}
          </p>
        </div>
      </div>
    );
  }

  const typeClass = toast?.type ? `khalo-toast--${toast.type}` : 'khalo-toast--info';
  const hasFloatingCart = totalItems > 0;

  return (
    <div
      id="toast"
      className={`khalo-toast ${typeClass}${hasFloatingCart ? ' has-floating-cart' : ''}${isVisible ? ' is-visible' : ''}`}
      role="status"
      aria-live="polite"
    >
      <div className="khalo-toast-pill">
        <span className="material-symbols-outlined khalo-toast-icon">
          {toast?.icon || 'check_circle'}
        </span>
        <span className="khalo-toast-text">{toast?.text || 'Done'}</span>
      </div>
    </div>
  );
}
