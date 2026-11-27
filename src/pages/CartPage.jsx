import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useLocationContext } from '../context/LocationContext';
import { useOrders } from '../context/OrderContext';
import { useToast } from '../context/ToastContext';
import { resolveAssetPath } from '../utils/assetPath';
import '../styles/pages/cart.css';

const ORDER_STAGES = [
  {
    step: 1,
    name: 'Order Placed & Confirmed',
    sub: 'Received by KhaLo Kitchen',
    icon: 'receipt_long',
    eta: '30–35 mins',
  },
  {
    step: 2,
    name: 'Kitchen Preparing',
    sub: 'Chef is frying & packing hot meal',
    icon: 'soup_kitchen',
    eta: '25–30 mins',
  },
  {
    step: 3,
    name: 'Rider Dispatched',
    sub: 'Rider is on the way with your hot meal',
    icon: 'moped',
    eta: '10–15 mins',
  },
  {
    step: 4,
    name: 'Delivered',
    sub: 'Piping hot food handed to you. Enjoy your KhaLo feast!',
    icon: 'home_pin',
    eta: 'Arrived',
  },
];

const RIDERS_POOL = [
  { name: 'Tariq Khan', phone: '+92 300 2849102', bike: 'Honda CG 125 • KHI-8291' },
  { name: 'Hamza Malik', phone: '+92 312 9014283', bike: 'Yamaha YBR 125 • KHI-4019' },
  { name: 'Bilal Ahmed', phone: '+92 333 4910294', bike: 'Super Power 70 • KHI-1738' },
  { name: 'Zeeshan Ali', phone: '+92 345 6192840', bike: 'Suzuki GS 150 • KHI-9031' },
];

const QUICK_PROMOS = [
  { code: 'KHALO20', val: '20% OFF', title: '20% OFF (Min Rs. 1,500)' },
  { code: 'FREEDEL', val: 'Free Del', title: 'Zero Delivery Fee (Min Rs. 800)' },
  { code: 'FEAST500', val: 'Rs. 500 OFF', title: 'Flat Rs. 500 OFF (Min Rs. 2,500)' },
  { code: 'MIDNIGHT40', val: '40% OFF', title: '40% Midnight Munchies (Min Rs. 500)' },
];

function computeOrderLiveMetrics(order, nowMs) {
  const placedAt = Number(order?.placedAt) || nowMs;
  const durationSec = Number(order?.durationSec) || 30 * 60;
  const elapsedSec = Math.max(0, Math.floor((nowMs - placedAt) / 1000));

  let stage = ORDER_STAGES[0];
  if (elapsedSec >= 1800) {
    stage = ORDER_STAGES[3];
  } else if (elapsedSec >= 720) {
    stage = ORDER_STAGES[2];
  } else if (elapsedSec >= 60) {
    stage = ORDER_STAGES[1];
  }

  const remainingSec = Math.max(0, durationSec - elapsedSec);
  const mins = Math.floor(remainingSec / 60);
  const secs = remainingSec % 60;
  const countdownText =
    stage.step >= 4
      ? '00:00'
      : `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  return {
    stage,
    countdownText,
    isExpired: elapsedSec >= 2700,
  };
}

function detectCardBrand(numStr) {
  const clean = numStr.replace(/\s+/g, '');
  if (/^4/.test(clean)) return 'VISA';
  if (/^(5[1-5]|2[2-7])/.test(clean)) return 'MASTERCARD';
  if (/^506/.test(clean)) return 'PAYPAK';
  return 'VISA';
}

export default function CartPage() {
  const navigate = useNavigate();
  const routerLocation = useLocation();

  const {
    cart,
    appliedPromo,
    totalItems,
    subtotal,
    deliveryFee,
    discountAmount,
    isFreeDeliveryApplied,
    promo,
    promoActive,
    promoWarning,
    grandTotal,
    incrementItem,
    decrementItem,
    removeFromCart,
    clearCart,
    applyPromoCode,
    removePromoCode,
  } = useCart();

  const { activeOrders, createOrder, removeOrder, saveAllOrders } = useOrders();
  const { location: selectedArea, manualAddress, setManualAddress } = useLocationContext();
  const { showToast } = useToast();

  const [promoInput, setPromoInput] = useState('');
  const [kitchenNote, setKitchenNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cod');

  // Inline card fields
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Live clock for order tracking timers
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [manualTrackingId, setManualTrackingId] = useState(null);
  const [dismissedUrlKey, setDismissedUrlKey] = useState('');
  const [copiedId, setCopiedId] = useState(false);

  const currentUrlKey = `${routerLocation.search}${routerLocation.hash}`;
  const urlTrackId = useMemo(() => {
    const params = new URLSearchParams(routerLocation.search);
    const trackParam = params.get('track') || params.get('orderPlaced');
    if (trackParam) return trackParam;
    if (routerLocation.hash === '#track' && activeOrders.length > 0) {
      return activeOrders[0].id;
    }
    return null;
  }, [routerLocation.search, routerLocation.hash, activeOrders]);

  const trackingOrderId =
    manualTrackingId || (dismissedUrlKey === currentUrlKey ? null : urlTrackId);

  const closeTrackingModal = useCallback(() => {
    setManualTrackingId(null);
    setDismissedUrlKey(currentUrlKey);
  }, [currentUrlKey]);

  const cleanLoc = useMemo(() => {
    const raw = selectedArea || 'Clifton, Karachi';
    return raw.replace(/^Karachi\s*—\s*/i, '').trim() || 'Clifton, Karachi';
  }, [selectedArea]);

  // Apply ?promo= query param when present in URL
  useEffect(() => {
    const params = new URLSearchParams(routerLocation.search);
    const paramPromo = params.get('promo');
    if (paramPromo) {
      const result = applyPromoCode(paramPromo);
      if (result.ok) {
        showToast({ text: result.message, icon: 'local_offer', type: 'success' });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routerLocation.search]);

  // Live 1s timer tick for active orders + prune orders older than 45 mins (2700s)
  useEffect(() => {
    if (activeOrders.length === 0) return undefined;

    const timer = setInterval(() => {
      const current = Date.now();
      setNowMs(current);

      const hasExpired = activeOrders.some(
        (order) => Math.floor((current - (Number(order.placedAt) || current)) / 1000) >= 2700
      );
      if (hasExpired) {
        const remaining = activeOrders.filter(
          (order) => Math.floor((current - (Number(order.placedAt) || current)) / 1000) < 2700
        );
        saveAllOrders(remaining);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [activeOrders, saveAllOrders]);

  // Close tracking modal on Escape
  useEffect(() => {
    if (!trackingOrderId) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeTrackingModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [trackingOrderId, closeTrackingModal]);

  const trackedOrder = useMemo(() => {
    if (!trackingOrderId) return null;
    return activeOrders.find((o) => o.id === trackingOrderId) || activeOrders[0] || null;
  }, [activeOrders, trackingOrderId]);

  const trackedMetrics = useMemo(() => {
    if (!trackedOrder) return null;
    return computeOrderLiveMetrics(trackedOrder, nowMs);
  }, [trackedOrder, nowMs]);

  const handleApplyPromo = (e) => {
    e?.preventDefault?.();
    const res = applyPromoCode(promoInput);
    if (!res.ok) {
      if (res.message) {
        showToast({ text: res.message, icon: 'error', type: 'error' });
      }
      return;
    }
    setPromoInput('');
    showToast({
      text: res.message,
      icon: res.unlocked ? (res.promo?.type === 'free_delivery' ? 'moped' : 'local_offer') : 'warning',
      type: res.unlocked ? 'success' : 'warning',
    });
  };

  const handleChipPromo = (code) => {
    const res = applyPromoCode(code);
    if (res.ok) {
      setPromoInput('');
      showToast({
        text: res.message,
        icon: res.unlocked ? (res.promo?.type === 'free_delivery' ? 'moped' : 'local_offer') : 'warning',
        type: res.unlocked ? 'success' : 'warning',
      });
    }
  };

  const handleRemovePromo = () => {
    const prev = removePromoCode();
    setPromoInput('');
    if (prev) {
      showToast({ text: `Coupon ${prev} removed`, icon: 'info', type: 'info' });
    }
  };

  const handleCardNumberChange = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    const parts = [];
    for (let i = 0; i < digits.length; i += 4) {
      parts.push(digits.slice(i, i + 4));
    }
    setCardNumber(parts.join(' '));
  };

  const handleCardExpiryChange = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 2) {
      let month = parseInt(digits.slice(0, 2), 10);
      if (month > 12) month = 12;
      if (month < 1 && digits.length === 2) month = 1;
      const monthStr = month < 10 ? `0${month}` : `${month}`;
      setCardExpiry(`${monthStr}/${digits.slice(2)}`);
    } else {
      setCardExpiry(digits);
    }
  };

  const handleAutofillVisa = () => {
    setCardName('Muhammad Wasif');
    setCardNumber('4242 4242 4242 4242');
    setCardExpiry('12/28');
    setCardCvv('888');
    showToast({ text: 'Demo Visa Card filled!', icon: 'credit_card', type: 'success' });
  };

  const handleAutofillMc = () => {
    setCardName('KhaLo Karachi User');
    setCardNumber('5555 4444 3333 2222');
    setCardExpiry('08/29');
    setCardCvv('543');
    showToast({ text: 'Demo Mastercard filled!', icon: 'credit_card', type: 'success' });
  };

  const placeOrderNow = (methodLabel, paymentStatusLabel, extraFields = {}) => {
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const orderId = `#KL-${randomNum}`;
    const assignedRider = RIDERS_POOL[Math.floor(Math.random() * RIDERS_POOL.length)];
    const detailedLoc = manualAddress ? `${cleanLoc} • ${manualAddress}` : cleanLoc;

    const newOrder = createOrder({
      id: orderId,
      placedAt: Date.now(),
      durationSec: 30 * 60,
      step: 1,
      statusText: 'Order Placed & Confirmed',
      statusSub:
        paymentStatusLabel === 'PAID'
          ? `Payment Received via ${methodLabel}`
          : 'Received by KhaLo Kitchen (Cash on Delivery)',
      statusIcon: 'receipt_long',
      items: cart.map((it) => ({
        id: it.id,
        title: it.title || it.name || it.item || 'Special KhaLo Meal',
        price: it.price,
        quantity: parseInt(it.quantity, 10) || 1,
        image: it.image,
      })),
      subtotal,
      deliveryFee,
      discount: discountAmount,
      promoCode: appliedPromo || null,
      grandTotal,
      location: cleanLoc,
      detailedAddress: detailedLoc,
      streetNotes: manualAddress,
      kitchenNote: kitchenNote.trim(),
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      eta: '30 mins',
      countdownText: '30:00',
      rider: assignedRider,
      paymentMethod: methodLabel,
      paymentStatus: paymentStatusLabel,
      ...extraFields,
    });

    clearCart();
    setManualTrackingId(newOrder.id);
    showToast({
      text: `Order ${newOrder.id} placed! Live tracking started.`,
      icon: 'check_circle',
      type: 'success',
    });
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;

    if (paymentMethod === 'cod') {
      placeOrderNow('Cash on Delivery (COD)', 'Pending (COD)');
      return;
    }

    const cleanNum = cardNumber.replace(/\s+/g, '');
    if (!cardName.trim() && !cleanNum && !cardExpiry.trim() && !cardCvv.trim()) {
      navigate('/payment');
      return;
    }

    if (cardName.trim().length < 3) {
      showToast({
        text: 'Enter full cardholder name or use Secure Card Gateway.',
        icon: 'error',
        type: 'error',
      });
      return;
    }
    if (cleanNum.length < 15) {
      showToast({
        text: 'Please enter a valid 16-digit card number.',
        icon: 'error',
        type: 'error',
      });
      return;
    }
    if (!/^\d{2}\/\d{2}$/.test(cardExpiry.trim())) {
      showToast({
        text: 'Please enter a valid expiry date (MM/YY).',
        icon: 'error',
        type: 'error',
      });
      return;
    }
    if (cardCvv.trim().length < 3) {
      showToast({ text: 'Please enter a valid CVV.', icon: 'error', type: 'error' });
      return;
    }

    const brand = detectCardBrand(cleanNum);
    const last4 = cleanNum.slice(-4);
    placeOrderNow(`Debit / Credit Card (${brand} •••• ${last4})`, 'PAID', {
      cardBrand: brand,
      cardLast4: last4,
      transactionId: `TXN-${Date.now()}`,
    });
  };

  const handleCopyOrderId = () => {
    if (!trackedOrder) return;
    navigator.clipboard?.writeText(trackedOrder.id).catch(() => {});
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 1800);
    showToast({
      text: `Order ID ${trackedOrder.id} copied!`,
      icon: 'content_copy',
      type: 'success',
    });
  };

  const cardBrandBadge = detectCardBrand(cardNumber);

  return (
    <>
      <main className="cart-page-main">
        <div className="container">
          {/* Page Header */}
          <div className="cart-page-header">
            <h1 className="cart-page-title">
              <span>Your Order Cart</span>
              <span className="cart-items-count-badge" id="cart-count-badge">
                {totalItems} {totalItems === 1 ? 'item' : 'items'}
              </span>
            </h1>
            <p className="cart-page-sub">
              Review your selected dishes, customize notes, and proceed to checkout.
            </p>
          </div>

          {/* Main Cart Layout Grid */}
          {cart.length > 0 && (
            <div className="cart-layout-grid" id="cart-layout-grid">
              {/* Left: Items List */}
              <div className="cart-items-container">
                <div className="cart-table-header">
                  <span>Dish &amp; Description</span>
                  <span>Quantity &amp; Total</span>
                </div>

                <div className="cart-items-list" id="cart-items-list">
                  {cart.map((item) => {
                    const price =
                      typeof item.price === 'number'
                        ? item.price
                        : parseInt(String(item.price).replace(/[^0-9]/g, ''), 10) || 0;
                    const qty = parseInt(item.quantity, 10) || 1;
                    const title = item.title || item.name || 'Delicious Dish';

                    return (
                      <div key={item.id} className="cart-row">
                        <img
                          src={resolveAssetPath(item.image || 'assets/Shahi Dum Biryani.jpg')}
                          alt={title}
                          className="cart-row-img"
                          onError={(e) => {
                            e.currentTarget.src = resolveAssetPath('assets/Shahi Dum Biryani.jpg');
                          }}
                        />
                        <div className="cart-row-info">
                          <h3 className="cart-row-title">{title}</h3>
                          <span className="cart-row-unit-price">
                            Rs. {price.toLocaleString()}
                          </span>
                        </div>
                        <div className="cart-row-qty">
                          <button
                            className="cart-qty-btn"
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => decrementItem(item.id)}
                          >
                            −
                          </button>
                          <span className="cart-qty-num">{qty}</span>
                          <button
                            className="cart-qty-btn"
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => incrementItem(item.id)}
                          >
                            +
                          </button>
                        </div>
                        <div className="cart-row-total">
                          Rs. {(price * qty).toLocaleString()}
                        </div>
                        <button
                          className="cart-row-remove"
                          type="button"
                          aria-label="Remove item"
                          onClick={() => {
                            removeFromCart(item.id);
                            showToast({
                              text: `${title} removed from cart`,
                              icon: 'delete',
                              type: 'info',
                            });
                          }}
                        >
                          <span className="material-symbols-outlined">delete</span>
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Special instructions */}
                <div className="cart-note-box">
                  <label htmlFor="cart-note" className="cart-note-label">
                    <span
                      className="material-symbols-outlined"
                      style={{ fontSize: '1.15rem', color: 'var(--primary-container)' }}
                    >
                      edit_note
                    </span>
                    <span>Kitchen &amp; Delivery Instructions</span>
                  </label>
                  <textarea
                    id="cart-note"
                    className="cart-note-input"
                    placeholder="e.g. Please bring extra raita, call upon arrival at gate, less spicy..."
                    value={kitchenNote}
                    onChange={(e) => setKitchenNote(e.target.value)}
                  />
                </div>
              </div>

              {/* Right: Order Summary Sidebar */}
              <aside className="cart-summary-card">
                <h2 className="cart-summary-title">Order Summary</h2>

                <div className="cart-summary-line">
                  <span>Subtotal</span>
                  <strong id="cart-subtotal">Rs. {subtotal.toLocaleString()}</strong>
                </div>

                <div className="cart-summary-line">
                  <span>Delivery Fee</span>
                  <strong id="cart-delivery-fee">
                    {deliveryFee === 0 ? (
                      <>
                        <span className="delivery-free-badge">
                          {isFreeDeliveryApplied ? 'FREE (FREEDEL)' : 'FREE'}
                        </span>{' '}
                        Rs. 0
                      </>
                    ) : (
                      `Rs. ${deliveryFee}`
                    )}
                  </strong>
                </div>

                {discountAmount > 0 && (
                  <div
                    className="cart-summary-line"
                    id="cart-discount-row"
                    style={{ color: 'var(--tertiary)' }}
                  >
                    <span>Voucher Discount</span>
                    <strong id="cart-discount-amount">
                      - Rs. {discountAmount.toLocaleString()}
                    </strong>
                  </div>
                )}

                {/* Promo Voucher Box */}
                <div className="promo-box" id="promo-box">
                  {appliedPromo && promoActive && promo ? (
                    <div className="promo-active-badge" id="promo-active-badge">
                      <div className="promo-active-info">
                        <span
                          className="material-symbols-outlined promo-active-icon"
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                        <div className="promo-active-text">
                          <span className="promo-active-tag">COUPON APPLIED</span>
                          <strong className="promo-active-code" id="promo-active-code">
                            {promo.code}
                          </strong>
                          <span className="promo-active-desc" id="promo-active-desc">
                            {promo.type === 'free_delivery'
                              ? 'Free express delivery unlocked (Saved Rs. 99)'
                              : `${promo.title} • Saved Rs. ${discountAmount.toLocaleString()}`}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="promo-remove-btn"
                        id="promo-remove-btn"
                        title="Remove promo code"
                        aria-label="Remove coupon"
                        onClick={handleRemovePromo}
                      >
                        <span className="material-symbols-outlined" aria-hidden="true">
                          close
                        </span>
                      </button>
                    </div>
                  ) : (
                    <form className="promo-form" id="promo-form" onSubmit={handleApplyPromo}>
                      <input
                        type="text"
                        className="promo-input"
                        id="promo-input"
                        placeholder="ENTER COUPON CODE"
                        autoComplete="off"
                        spellCheck={false}
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                      />
                      <button className="promo-btn" id="promo-btn" type="submit">
                        Apply
                      </button>
                    </form>
                  )}

                  {appliedPromo && !promoActive && promoWarning && (
                    <p
                      className="promo-warning-text"
                      id="promo-warning-text"
                      style={{ display: 'block' }}
                    >
                      ⚠️ {promoWarning}
                    </p>
                  )}

                  {/* Quick Suggestions */}
                  <div className="promo-suggestions-section">
                    <div className="promo-suggestions-header">
                      <span className="promo-suggestions-title">
                        <span
                          className="material-symbols-outlined"
                          style={{ fontSize: '14px', verticalAlign: 'middle' }}
                        >
                          local_offer
                        </span>
                        Hot Deals Coupons:
                      </span>
                      <Link to="/deals" className="promo-deals-link" title="Explore Deals Page">
                        All Deals →
                      </Link>
                    </div>
                    <div className="promo-chips-list" id="promo-chips-list">
                      {QUICK_PROMOS.map((chip) => (
                        <button
                          key={chip.code}
                          type="button"
                          className={`promo-chip${
                            appliedPromo === chip.code && promoActive ? ' is-active' : ''
                          }`}
                          title={chip.title}
                          onClick={() => handleChipPromo(chip.code)}
                        >
                          <span className="chip-code">{chip.code}</span>
                          <span className="chip-val">{chip.val}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Destination Chip */}
                <div className="cart-dest-chip">
                  <div>
                    <small
                      style={{
                        color: 'var(--text-caption)',
                        display: 'block',
                        fontWeight: 600,
                      }}
                    >
                      DELIVERING TO AREA
                    </small>
                    <strong id="cart-dest-location-text">{cleanLoc}</strong>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Link
                      to="/profile#tab-addresses"
                      className="cart-dest-link"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                      title="Change Area"
                    >
                      <span>Change Area</span>
                      <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>
                        arrow_forward
                      </span>
                    </Link>
                  </div>
                </div>

                {/* Manual Street / House Box */}
                <div className="cart-manual-address-card" id="cart-manual-address-card">
                  <div className="manual-address-header">
                    <div className="manual-address-label-wrap">
                      <span
                        className="material-symbols-outlined manual-address-icon"
                        aria-hidden="true"
                      >
                        home_pin
                      </span>
                      <label htmlFor="cart-manual-address-input" className="manual-address-title">
                        House / Flat No., Gali &amp; Street
                      </label>
                    </div>
                  </div>
                  <p className="manual-address-desc">
                    Gali number, makan ya flat number aur delivery notes yahan add karein:
                  </p>
                  <div className="manual-address-input-wrap">
                    <textarea
                      id="cart-manual-address-input"
                      className="manual-address-textarea"
                      rows="2"
                      placeholder="e.g. Gali #4, House #B-12, Near Madina Masjid, Flat 3B. Bell do dafa bajayein..."
                      aria-label="Manual street address and rider instructions"
                      value={manualAddress}
                      onChange={(e) => setManualAddress(e.target.value)}
                    />
                  </div>
                  <div className="manual-address-footer">
                    <span className="manual-address-hint">
                      <span className="material-symbols-outlined hint-icon">electric_moped</span>
                      <span>Rider will deliver directly to this exact address</span>
                    </span>
                    {manualAddress && (
                      <button
                        type="button"
                        className="btn-clear-manual-addr"
                        id="btnClearManualAddr"
                        title="Clear street input"
                        onClick={() => setManualAddress('')}
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>

                {/* Payment Method Options */}
                <div className="cart-payment-methods-card" id="cart-payment-methods-card">
                  <div className="payment-methods-header">
                    <div className="payment-methods-title-wrap">
                      <span
                        className="material-symbols-outlined payment-methods-icon"
                        aria-hidden="true"
                      >
                        payments
                      </span>
                      <span className="payment-methods-title">Payment Method</span>
                    </div>
                  </div>

                  <div
                    className="payment-methods-list"
                    role="radiogroup"
                    aria-label="Select Payment Method"
                  >
                    <label
                      className={`payment-method-row${
                        paymentMethod === 'cod' ? ' is-selected' : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name="cart_payment_method"
                        value="cod"
                        checked={paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                      />
                      <div className="method-radio-indicator"></div>
                      <div className="method-details">
                        <div className="method-title-line">
                          <span className="method-name">Cash on Delivery</span>
                          <span className="method-tag method-tag-cod">COD</span>
                        </div>
                        <span className="method-caption">
                          Pay cash upon delivery at your door
                        </span>
                      </div>
                      <span className="material-symbols-outlined method-icon">local_atm</span>
                    </label>

                    <label
                      className={`payment-method-row${
                        paymentMethod === 'card' ? ' is-selected' : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name="cart_payment_method"
                        value="card"
                        checked={paymentMethod === 'card'}
                        onChange={() => setPaymentMethod('card')}
                      />
                      <div className="method-radio-indicator"></div>
                      <div className="method-details">
                        <div className="method-title-line">
                          <span className="method-name">Debit / Credit Card</span>
                          <div className="card-brand-badges">
                            <svg
                              className="official-brand-svg visa-svg"
                              viewBox="0 0 36 22"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-label="Visa"
                            >
                              <rect
                                width="36"
                                height="22"
                                rx="4"
                                fill="#FFFFFF"
                                stroke="#E5E7EB"
                                strokeWidth="0.8"
                              />
                              <path
                                d="M14.5 15.8l1.8-10.7h2.8l-1.8 10.7h-2.8zm8.2-10.5c-.6-.2-1.5-.4-2.6-.4-2.8 0-4.8 1.5-4.8 3.6 0 1.6 1.4 2.5 2.5 3 .1.6 1.5.9 1.5 1.4 0 .7-.9 1-1.7 1-1.1 0-1.7-.2-2.6-.6l-.4-.2-.4 2.1c.6.2 1.7.5 2.8.5 3 0 5-1.5 5-3.7 0-1.2-.8-2.3-2.5-3-1-.5-1.7-.9-1.7-1.5 0-.5.6-1 1.7-1 .9 0 1.6.2 2.1.5l.2.1.4-1.8zm6.5 5.2l1.4-3.7.8 3.7h-2.2zm3.2 5.3l-2-9.6c-.1-.5-.5-.7-.9-.7h-3.5c-.3 0-.6.1-.7.5l-3.9 9.8h3l.6-1.6h3.6l.3 1.6h2.6zm-18.8-10.7l-2.7 7.3-.3-1.5c-.5-1.7-2-3.5-3.7-4.4l2.5 9.2h3l4.5-10.6h-3.3z"
                                fill="#1434CB"
                              />
                              <path
                                d="M8.7 5.1h-4.7l-.1.5c3.7.9 6.1 3.2 7.1 5.9l-1-5.3c-.2-.8-.7-1.1-1.3-1.1z"
                                fill="#F7B600"
                              />
                            </svg>
                            <svg
                              className="official-brand-svg mc-svg"
                              viewBox="0 0 36 22"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-label="Mastercard"
                            >
                              <rect
                                width="36"
                                height="22"
                                rx="4"
                                fill="#FFFFFF"
                                stroke="#E5E7EB"
                                strokeWidth="0.8"
                              />
                              <circle cx="14" cy="11" r="6.5" fill="#EB001B" />
                              <circle cx="22" cy="11" r="6.5" fill="#F79E1B" />
                              <path
                                d="M18 6.45a6.5 6.5 0 0 0 0 9.1 6.5 6.5 0 0 0 0-9.1z"
                                fill="#FF5F00"
                              />
                            </svg>
                          </div>
                        </div>
                        <span className="method-caption">
                          Pay online with Debit or Credit Card
                        </span>
                      </div>
                      <span className="material-symbols-outlined method-icon">credit_card</span>
                    </label>
                  </div>

                  {paymentMethod === 'cod' ? (
                    <div className="payment-cod-info" id="payment-cod-info">
                      <span
                        className="material-symbols-outlined"
                        style={{
                          color: 'var(--primary-container, #ff6b35)',
                          fontSize: '1.15rem',
                        }}
                      >
                        local_shipping
                      </span>
                      <span>Keep exact cash ready for the rider when your food arrives.</span>
                    </div>
                  ) : (
                    <div className="payment-card-form-wrap" id="payment-card-form-wrap">
                      <div className="card-quick-fill-row">
                        <span className="quick-fill-label">Instant Test:</span>
                        <button
                          type="button"
                          className="btn-demo-autofill"
                          id="cart-autofill-visa"
                          onClick={handleAutofillVisa}
                        >
                          ⚡ Test Visa
                        </button>
                        <button
                          type="button"
                          className="btn-demo-autofill"
                          id="cart-autofill-mc"
                          onClick={handleAutofillMc}
                        >
                          ⚡ Test Mastercard
                        </button>
                        <Link
                          to="/payment"
                          className="btn-demo-autofill"
                          style={{ textDecoration: 'none' }}
                        >
                          Full Gateway →
                        </Link>
                      </div>

                      <div className="card-inputs-grid">
                        <div className="card-input-group">
                          <label htmlFor="cart-card-name" className="card-input-label">
                            Cardholder Name
                          </label>
                          <input
                            type="text"
                            id="cart-card-name"
                            className="card-input-field"
                            placeholder="Name on Card"
                            autoComplete="cc-name"
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                          />
                        </div>

                        <div className="card-input-group">
                          <label htmlFor="cart-card-number" className="card-input-label">
                            Card Number
                          </label>
                          <div className="card-input-with-icon">
                            <input
                              type="text"
                              id="cart-card-number"
                              className="card-input-field"
                              placeholder="0000 0000 0000 0000"
                              maxLength={19}
                              inputMode="numeric"
                              autoComplete="cc-number"
                              value={cardNumber}
                              onChange={(e) => handleCardNumberChange(e.target.value)}
                            />
                            <span className="card-brand-badge-inline" id="cart-card-brand-badge">
                              {cardBrandBadge}
                            </span>
                          </div>
                        </div>

                        <div className="card-input-row-half">
                          <div className="card-input-group">
                            <label htmlFor="cart-card-expiry" className="card-input-label">
                              Expiry (MM/YY)
                            </label>
                            <input
                              type="text"
                              id="cart-card-expiry"
                              className="card-input-field"
                              placeholder="MM/YY"
                              maxLength={5}
                              inputMode="numeric"
                              autoComplete="cc-exp"
                              value={cardExpiry}
                              onChange={(e) => handleCardExpiryChange(e.target.value)}
                            />
                          </div>
                          <div className="card-input-group">
                            <label htmlFor="cart-card-cvv" className="card-input-label">
                              CVV
                            </label>
                            <input
                              type="password"
                              id="cart-card-cvv"
                              className="card-input-field"
                              placeholder="•••"
                              maxLength={4}
                              inputMode="numeric"
                              autoComplete="cc-csc"
                              value={cardCvv}
                              onChange={(e) =>
                                setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))
                              }
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Grand Total */}
                <div className="cart-summary-total">
                  <span className="cart-total-label">Grand Total</span>
                  <span className="cart-total-amount" id="cart-grand-total">
                    Rs. {grandTotal.toLocaleString()}
                  </span>
                </div>

                {/* Checkout Button */}
                <button
                  className="cart-checkout-btn"
                  id="cart-checkout-btn"
                  type="button"
                  onClick={handleCheckout}
                >
                  <span id="cart-checkout-btn-text">
                    {paymentMethod === 'card'
                      ? cardNumber.trim()
                        ? `Pay Rs. ${grandTotal.toLocaleString()} & Place Order`
                        : `Proceed to Card Gateway • Rs. ${grandTotal.toLocaleString()}`
                      : 'Confirm Order (Cash on Delivery)'}
                  </span>
                  <span className="material-symbols-outlined" id="cart-checkout-btn-icon">
                    arrow_forward
                  </span>
                </button>
              </aside>
            </div>
          )}

          {/* Active Live Orders Container */}
          {activeOrders.length > 0 && (
            <div
              className="active-orders-container"
              id="active-orders-container"
              style={{ display: 'flex' }}
            >
              {activeOrders.map((order) => {
                const metrics = computeOrderLiveMetrics(order, nowMs);
                const orderItems = Array.isArray(order.items) ? order.items : [];
                const isCardPaid =
                  order.paymentMethod && order.paymentMethod.includes('Card');

                return (
                  <div
                    key={order.id}
                    className="active-order-card"
                    data-order-id={order.id}
                  >
                    <div className="active-order-header">
                      <div className="active-order-title-group">
                        <span className="active-order-badge-live">
                          <span className="pulse-dot"></span> LIVE ORDER
                        </span>
                        <span className="active-order-id">{order.id}</span>
                      </div>
                      <span className="active-order-status-pill">
                        {metrics.stage.name}
                      </span>
                    </div>

                    <div className="active-order-body">
                      <div className="active-order-status-main">
                        <div className="status-icon-box">
                          <span className="material-symbols-outlined">
                            {metrics.stage.icon}
                          </span>
                        </div>
                        <div className="status-text-box">
                          <h4>{metrics.stage.name}</h4>
                          <p>{metrics.stage.sub}</p>
                        </div>
                      </div>

                      {/* Ordered Dishes Strip */}
                      <div className="active-order-dishes-strip">
                        <div className="active-order-dishes-header">
                          <div className="active-order-dishes-title">
                            <span className="material-symbols-outlined">
                              restaurant_menu
                            </span>
                            <span>Items in this Order</span>
                          </div>
                        </div>
                        <div className="order-dishes-tags">
                          {orderItems.length > 0 ? (
                            orderItems.map((it, idx) => (
                              <span
                                key={`${order.id}-item-${idx}`}
                                className="order-dish-tag"
                              >
                                <span className="dish-tag-qty">
                                  {parseInt(it.quantity, 10) || 1}x
                                </span>
                                <span className="dish-tag-name">
                                  {it.title || it.name || 'Delicious Dish'}
                                </span>
                              </span>
                            ))
                          ) : (
                            <span className="order-dish-tag">
                              <span className="dish-tag-name">
                                Special KhaLo Feast
                              </span>
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="active-order-meta-grid">
                        <div className="meta-item">
                          <span className="meta-label">Estimated Arrival</span>
                          <div className="meta-arrival-row">
                            <span className="meta-val highlight">
                              {metrics.stage.eta}
                            </span>
                            <span className="small-countdown-chip">
                              <span className="material-symbols-outlined">
                                schedule
                              </span>{' '}
                              {metrics.stage.step >= 4
                                ? 'Arrived'
                                : metrics.countdownText}
                            </span>
                          </div>
                        </div>
                        <div className="meta-item">
                          <span className="meta-label">Delivering To</span>
                          <span className="meta-val">
                            {order.detailedAddress ||
                              order.location ||
                              'Clifton, Karachi'}
                          </span>
                        </div>
                        <div className="meta-item">
                          <span className="meta-label">Payment</span>
                          <span
                            className="meta-val"
                            style={{
                              color: isCardPaid ? '#059669' : '#ea580c',
                              fontWeight: 700,
                            }}
                          >
                            {isCardPaid
                              ? 'Paid via Card'
                              : 'Cash on Delivery (COD)'}
                          </span>
                        </div>
                        <div className="meta-item">
                          <span className="meta-label">Grand Total</span>
                          <span className="meta-val">
                            Rs. {(Number(order.grandTotal) || 0).toLocaleString()}
                          </span>
                        </div>
                      </div>

                      <div className="active-order-actions">
                        <button
                          type="button"
                          className="active-card-btn-primary"
                          onClick={() => setManualTrackingId(order.id)}
                        >
                          <span className="material-symbols-outlined">moped</span>
                          Open Live Tracker
                        </button>
                        <button
                          type="button"
                          className="active-card-btn-outline"
                          onClick={() => {
                            removeOrder(order.id);
                            showToast({
                              text: `Order ${order.id} cancelled / cleared`,
                              icon: 'delete',
                              type: 'info',
                            });
                          }}
                        >
                          Cancel / Clear
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Empty State Fallback */}
          {cart.length === 0 && (
            <div className="cart-empty-state" id="cart-empty-state">
              <span className="material-symbols-outlined cart-empty-icon">
                remove_shopping_cart
              </span>
              <h2 className="cart-empty-title">Your Cart is Currently Empty</h2>
              <p className="cart-empty-desc">
                Looks like you haven’t added any dishes yet. Use KhaLo’s Meal Matcher or explore
                Karachi’s most popular kitchens!
              </p>
              <div className="cart-empty-actions">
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

      {/* Live Order Tracking Modal */}
      {trackedOrder && trackedMetrics && (
        <div
          className="order-modal-overlay is-open"
          id="order-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Order Tracking"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeTrackingModal();
          }}
        >
          <div className="order-modal-card">
            <button
              type="button"
              className="order-modal-close-icon-btn"
              id="order-modal-x-btn"
              aria-label="Close modal"
              onClick={closeTrackingModal}
            >
              <span className="material-symbols-outlined">close</span>
            </button>

            <div className="order-success-icon">
              <span className="material-symbols-outlined">check_circle</span>
            </div>
            <h2 className="order-modal-title">Order Placed Successfully!</h2>
            <p className="order-modal-sub">
              Your order is confirmed and currently being freshly prepared in Karachi.
            </p>

            <div className="order-id-box">
              <div className="order-id-info">
                <span className="order-id-label">YOUR TRACKING ID</span>
                <strong className="order-id-text" id="order-modal-id">
                  {trackedOrder.id}
                </strong>
              </div>
              <button
                type="button"
                className="order-copy-btn"
                id="order-copy-btn"
                title="Copy Order ID"
                onClick={handleCopyOrderId}
              >
                <span className="material-symbols-outlined">
                  {copiedId ? 'check' : 'content_copy'}
                </span>
                <span id="order-copy-text">{copiedId ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="order-tracker-timeline">
              {ORDER_STAGES.map((st, idx) => {
                const isDone = trackedMetrics.stage.step > st.step;
                const isActive = trackedMetrics.stage.step === st.step;
                return (
                  <div key={st.step}>
                    <div
                      className={`tracker-step${isDone ? ' step-done' : ''}${
                        isActive ? ' step-active' : ''
                      }`}
                    >
                      <div className="tracker-node">
                        <span className="material-symbols-outlined">
                          {isDone ? 'check' : st.icon}
                        </span>
                      </div>
                      <div className="tracker-info">
                        <strong>{st.name}</strong>
                        <small>{st.sub}</small>
                      </div>
                    </div>
                    {idx < ORDER_STAGES.length - 1 && <div className="tracker-line-connector"></div>}
                  </div>
                );
              })}
            </div>

            <div className="order-delivery-timer-box" id="order-delivery-timer-box">
              <div className="timer-box-left">
                <div className="timer-icon-circle">
                  <span className="material-symbols-outlined timer-icon-pulse">schedule</span>
                </div>
                <div className="timer-box-content">
                  <span className="timer-badge-label">LIVE DELIVERY COUNTDOWN</span>
                  <span className="timer-clock-digits" id="modal-timer-countdown">
                    {trackedMetrics.countdownText} Mins
                  </span>
                </div>
              </div>
            </div>

            <div className="modal-order-dishes-card" id="modal-order-dishes-strip">
              <div className="modal-dishes-header">
                <div className="modal-dishes-title">
                  <span className="material-symbols-outlined">restaurant_menu</span>
                  <span>Items in this Order</span>
                </div>
              </div>
              <div className="modal-dishes-tags" id="modal-order-dishes-tags">
                {(trackedOrder.items || []).map((it, idx) => (
                  <span key={`${trackedOrder.id}-tag-${idx}`} className="modal-dish-tag">
                    {it.quantity}× {it.title || it.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="order-delivery-meta-strip">
              <div className="order-meta-row-top">
                <div className="order-meta-box">
                  <span className="material-symbols-outlined meta-icon">timer</span>
                  <div className="meta-box-text">
                    <small>EST. TIME</small>
                    <strong id="order-modal-eta">{trackedMetrics.stage.eta}</strong>
                  </div>
                </div>
                <div className="order-meta-box">
                  <span className="material-symbols-outlined meta-icon">payments</span>
                  <div className="meta-box-text">
                    <small>PAYMENT</small>
                    <strong id="order-modal-total">
                      Rs. {(Number(trackedOrder.grandTotal) || 0).toLocaleString()} (
                      {trackedOrder.paymentStatus === 'PAID' ? 'PAID' : 'COD'})
                    </strong>
                  </div>
                </div>
              </div>
              <div className="order-meta-box order-meta-box-dest">
                <span className="material-symbols-outlined meta-icon">location_on</span>
                <div className="meta-box-text">
                  <small>DELIVER TO</small>
                  <strong id="order-modal-dest">
                    {trackedOrder.detailedAddress || trackedOrder.location || cleanLoc}
                  </strong>
                </div>
              </div>
            </div>

            {trackedOrder.rider && (
              <div className="order-rider-card">
                <div className="rider-avatar">
                  <span className="material-symbols-outlined">sports_motorsports</span>
                </div>
                <div className="rider-details">
                  <strong className="rider-name">{trackedOrder.rider.name}</strong>
                  <span className="rider-sub">
                    {trackedOrder.rider.bike} • {trackedOrder.rider.phone}
                  </span>
                </div>
                <button
                  type="button"
                  className="rider-call-btn"
                  id="rider-call-btn"
                  onClick={() =>
                    showToast({
                      text: `Calling ${trackedOrder.rider.name} (${trackedOrder.rider.phone})...`,
                      icon: 'call',
                      type: 'info',
                    })
                  }
                >
                  <span className="material-symbols-outlined">call</span>
                  <span>Call Rider</span>
                </button>
              </div>
            )}

            <div className="order-modal-actions" style={{ marginTop: '1.25rem' }}>
              <button
                className="btn-primary"
                id="order-modal-close-btn"
                type="button"
                style={{
                  width: '100%',
                  justifyContent: 'center',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.95rem 1.5rem',
                  borderRadius: 'var(--radius-full)',
                  fontWeight: 700,
                  fontSize: '1rem',
                  cursor: 'pointer',
                  border: 'none',
                }}
                onClick={() => {
                  closeTrackingModal();
                  navigate('/home');
                }}
              >
                <span className="material-symbols-outlined">home</span>
                <span>Back to Home</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
