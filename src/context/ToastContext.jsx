import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const ToastContext = createContext(null);

function normalizeToastPayload(options, fallbackIcon = 'check_circle') {
  let text = '';
  let icon = fallbackIcon || 'check_circle';
  let type = 'info';

  if (typeof options === 'object' && options !== null) {
    type = options.type || 'info';
    icon =
      options.icon ||
      (type === 'location'
        ? 'location_on'
        : type === 'favorite'
          ? 'favorite'
          : type === 'unfavorite'
            ? 'favorite_border'
            : type === 'error'
              ? 'error'
              : type === 'warning'
                ? 'warning'
                : 'check_circle');

    if (type === 'favorite') {
      text = options.text || options.title || 'Saved to Favorites';
    } else if (type === 'unfavorite') {
      text = options.text || options.title || 'Removed from Favorites';
    } else if (type === 'location') {
      const area = (options.text || options.title || '').replace(/^Karachi\s*—\s*/i, '').trim();
      text = area ? `Delivering to ${area}` : 'Delivery Area Set';
    } else if (type === 'cart') {
      text = options.text || options.title || 'Added to Cart';
    } else {
      text = options.text || options.title || options.desc || options.message || 'Updated';
    }

    return {
      id: Date.now(),
      type,
      icon,
      text: text.length > 48 ? `${text.substring(0, 46)}…` : text,
      title: options.title || '',
      message: options.desc || options.message || text,
    };
  }

  const msg = String(options || '').trim();
  if (/saved to favorites/i.test(msg)) {
    type = 'favorite';
    icon = 'favorite';
    text = 'Saved to Favorites';
  } else if (/removed from favorites/i.test(msg)) {
    type = 'unfavorite';
    icon = 'favorite_border';
    text = 'Removed from Favorites';
  } else if (/^Delivery area set to:/i.test(msg)) {
    type = 'location';
    icon = 'location_on';
    const area = msg
      .replace(/^Delivery area set to:\s*/i, '')
      .replace(/^Karachi\s*—\s*/i, '')
      .trim();
    text = area ? `Delivering to ${area}` : 'Delivery Area Set';
  } else if (/copied/i.test(msg)) {
    type = 'info';
    icon = 'content_copy';
    text = 'Code Copied';
  } else if (
    /added to cart/i.test(msg) ||
    /cart updated/i.test(msg) ||
    fallbackIcon === 'shopping_cart' ||
    fallbackIcon === 'shopping_bag'
  ) {
    type = 'cart';
    icon = 'shopping_bag';
    text = msg || 'Added to Cart';
  } else if (/removed/i.test(msg)) {
    type = 'unfavorite';
    icon = 'delete';
    text = msg || 'Item Removed';
  } else if (fallbackIcon === 'error') {
    type = 'error';
    icon = 'error';
    text = msg;
  } else if (fallbackIcon === 'warning') {
    type = 'warning';
    icon = 'warning';
    text = msg;
  } else {
    type = 'info';
    icon = fallbackIcon || 'check_circle';
    text = msg;
  }

  if (!text) text = 'Done';
  if (text.length > 48) {
    text = `${text.substring(0, 46)}…`;
  }

  return {
    id: Date.now(),
    type,
    icon,
    text,
    title: 'Notice',
    message: msg || text,
  };
}

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const timerRef = useRef(null);

  const hideToast = useCallback(() => {
    setIsVisible(false);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const showToast = useCallback((optionsOrMessage, fallbackIcon = 'check_circle', duration = 2800) => {
    const payload = normalizeToastPayload(optionsOrMessage, fallbackIcon);
    setToast(payload);
    setIsVisible(true);

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      setIsVisible(false);
    }, duration);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <ToastContext.Provider value={{ toast, isVisible, showToast, hideToast }}>
      {children}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return ctx;
}
