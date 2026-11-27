import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  DELIVERY_FEE_BASE,
  FREE_DELIVERY_THRESHOLD,
  PROMO_CODES,
} from '../data/promos';
import { resolveAssetPath } from '../utils/assetPath';
import {
  STORAGE_KEYS,
  readStorageJSON,
  readStorageString,
  removeStorageKey,
  writeStorageJSON,
  writeStorageString,
} from '../utils/storage';

const CartContext = createContext(null);

function parsePrice(rawPrice) {
  if (typeof rawPrice === 'number' && !Number.isNaN(rawPrice)) return rawPrice;
  const parsed = parseInt(String(rawPrice || '').replace(/[^0-9]/g, ''), 10);
  return Number.isNaN(parsed) ? 0 : parsed;
}

/**
 * Normalizes legacy cart items supporting both `quantity` (cart.js/menu.js/home.js)
 * and `qty` (profile.js) into canonical `quantity` without losing any fields.
 */
function normalizeCartItem(item) {
  if (!item || typeof item !== 'object') return null;
  const rawQty = item.quantity !== undefined ? item.quantity : item.qty;
  const quantity = Math.max(1, parseInt(rawQty, 10) || 1);
  return {
    ...item,
    id: item.id,
    title: item.title || item.name || 'Special Dish',
    price: parsePrice(item.price),
    quantity,
    image: resolveAssetPath(item.image || 'Shahi Dum Biryani.jpg'),
  };
}

function loadCartFromStorage() {
  const stored = readStorageJSON(STORAGE_KEYS.CART, []);
  if (!Array.isArray(stored)) return [];
  return stored.map(normalizeCartItem).filter(Boolean);
}

function loadPromoFromStorage() {
  return readStorageString(STORAGE_KEYS.APPLIED_PROMO, '').trim().toUpperCase();
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCartFromStorage);
  const [appliedPromo, setAppliedPromo] = useState(loadPromoFromStorage);

  const persistCart = useCallback((nextCart) => {
    const normalized = nextCart.map(normalizeCartItem).filter(Boolean);
    writeStorageJSON(STORAGE_KEYS.CART, normalized);
    return normalized;
  }, []);

  const addToCart = useCallback(
    (item, qtyToAdd = 1) => {
      if (!item || !item.id) return;
      const addQty = Math.max(1, parseInt(qtyToAdd, 10) || 1);

      setCart((prev) => {
        const existingIdx = prev.findIndex(
          (i) => String(i.id) === String(item.id)
        );
        let next;
        if (existingIdx > -1) {
          next = prev.map((entry, idx) =>
            idx === existingIdx
              ? { ...entry, quantity: (entry.quantity || 1) + addQty }
              : entry
          );
        } else {
          const normalizedNew = normalizeCartItem({
            ...item,
            quantity: addQty,
          });
          next = normalizedNew ? [...prev, normalizedNew] : prev;
        }
        return persistCart(next);
      });
    },
    [persistCart]
  );

  const removeFromCart = useCallback(
    (id) => {
      setCart((prev) => {
        const next = prev.filter((i) => String(i.id) !== String(id));
        return persistCart(next);
      });
    },
    [persistCart]
  );

  const updateQuantity = useCallback(
    (id, nextQty) => {
      const qty = parseInt(nextQty, 10) || 0;
      setCart((prev) => {
        if (qty <= 0) {
          return persistCart(prev.filter((i) => String(i.id) !== String(id)));
        }
        const next = prev.map((i) =>
          String(i.id) === String(id) ? { ...i, quantity: qty } : i
        );
        return persistCart(next);
      });
    },
    [persistCart]
  );

  const incrementItem = useCallback(
    (id) => {
      setCart((prev) => {
        const next = prev.map((i) =>
          String(i.id) === String(id)
            ? { ...i, quantity: (i.quantity || 1) + 1 }
            : i
        );
        return persistCart(next);
      });
    },
    [persistCart]
  );

  const decrementItem = useCallback(
    (id) => {
      setCart((prev) => {
        const target = prev.find((i) => String(i.id) === String(id));
        if (!target) return prev;
        const nextQty = (target.quantity || 1) - 1;
        const next =
          nextQty <= 0
            ? prev.filter((i) => String(i.id) !== String(id))
            : prev.map((i) =>
                String(i.id) === String(id) ? { ...i, quantity: nextQty } : i
              );
        return persistCart(next);
      });
    },
    [persistCart]
  );

  const clearCart = useCallback(() => {
    removeStorageKey(STORAGE_KEYS.CART);
    removeStorageKey(STORAGE_KEYS.APPLIED_PROMO);
    setCart([]);
    setAppliedPromo('');
  }, []);

  const getItemQuantity = useCallback(
    (id) => {
      const found = cart.find((i) => String(i.id) === String(id));
      return found ? found.quantity || 1 : 0;
    },
    [cart]
  );

  const totals = useMemo(() => {
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    const subtotal = cart.reduce(
      (sum, item) => sum + parsePrice(item.price) * (item.quantity || 1),
      0
    );

    let appliedDiscount = 0;
    let isFreeDeliveryApplied = false;
    let promoWarning = '';
    let promoActive = false;
    const promo = appliedPromo ? PROMO_CODES[appliedPromo] : null;

    if (promo && subtotal > 0) {
      if (subtotal >= promo.minSubtotal) {
        promoActive = true;
        if (promo.type === 'percent') {
          appliedDiscount = Math.round(subtotal * (promo.value / 100));
        } else if (promo.type === 'flat') {
          appliedDiscount = Math.min(subtotal, promo.value);
        } else if (promo.type === 'free_delivery') {
          isFreeDeliveryApplied = true;
        }
      } else {
        const needed = promo.minSubtotal - subtotal;
        promoWarning = `Add Rs. ${needed.toLocaleString()} more to activate ${promo.code} (${promo.title})`;
      }
    }

    const isFreeDelivery =
      subtotal >= FREE_DELIVERY_THRESHOLD || isFreeDeliveryApplied;
    const deliveryFee = subtotal === 0 ? 0 : isFreeDelivery ? 0 : DELIVERY_FEE_BASE;
    const grandTotal =
      subtotal === 0 ? 0 : Math.max(0, subtotal + deliveryFee - appliedDiscount);

    return {
      totalItems,
      subtotal,
      deliveryFee,
      discountAmount: appliedDiscount,
      isFreeDeliveryApplied,
      isFreeDelivery,
      grandTotal,
      promo,
      promoActive,
      promoWarning,
    };
  }, [cart, appliedPromo]);

  const applyPromoCode = useCallback(
    (rawCode) => {
      const code = String(rawCode || '').trim().toUpperCase();
      if (!code) return { ok: false, reason: 'empty' };

      const promo = PROMO_CODES[code];
      if (!promo) {
        return {
          ok: false,
          reason: 'invalid',
          message: 'Invalid coupon. Try KHALO20, FREEDEL or FEAST500',
        };
      }

      writeStorageString(STORAGE_KEYS.APPLIED_PROMO, code);
      setAppliedPromo(code);

      if (totals.subtotal >= promo.minSubtotal) {
        return {
          ok: true,
          unlocked: true,
          promo,
          message:
            promo.type === 'free_delivery'
              ? 'Free delivery coupon FREEDEL applied!'
              : `Voucher ${code} applied successfully!`,
        };
      }

      const diff = promo.minSubtotal - totals.subtotal;
      return {
        ok: true,
        unlocked: false,
        promo,
        message: `Add Rs. ${diff.toLocaleString()} more to unlock ${code}`,
      };
    },
    [totals.subtotal]
  );

  const removePromoCode = useCallback(() => {
    const prev = appliedPromo;
    removeStorageKey(STORAGE_KEYS.APPLIED_PROMO);
    setAppliedPromo('');
    return prev;
  }, [appliedPromo]);

  useEffect(() => {
    function handleStorage(event) {
      if (event.key === STORAGE_KEYS.CART) {
        setCart(loadCartFromStorage());
      }
      if (event.key === STORAGE_KEYS.APPLIED_PROMO) {
        setAppliedPromo(loadPromoFromStorage());
      }
    }
    function handleSessionReset() {
      setCart([]);
      setAppliedPromo('');
    }
    window.addEventListener('storage', handleStorage);
    window.addEventListener('khalo:session-reset', handleSessionReset);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('khalo:session-reset', handleSessionReset);
    };
  }, []);

  return (
    <CartContext.Provider
      value={{
        cart,
        appliedPromo,
        ...totals,
        addToCart,
        removeFromCart,
        updateQuantity,
        incrementItem,
        decrementItem,
        clearCart,
        getItemQuantity,
        applyPromoCode,
        removePromoCode,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
