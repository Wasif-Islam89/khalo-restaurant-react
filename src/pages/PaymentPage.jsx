import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/components/location-dropdown.css';
import '../styles/pages/payment.css';
import Toast from '../components/common/Toast';
import { useCart } from '../context/CartContext';
import { useLocationContext } from '../context/LocationContext';
import { useOrders } from '../context/OrderContext';
import { useToast } from '../context/ToastContext';
import { resolveAssetPath } from '../utils/assetPath';

const RIDERS_POOL = [
  { name: 'Tariq Mehmood', phone: '+92 312 8492019', bike: 'Honda CD70 (KHI-8921)' },
  { name: 'Zubair Khan', phone: '+92 301 5591024', bike: 'Yamaha YBR (KHI-3042)' },
  { name: 'Bilal Ahmed', phone: '+92 333 4910291', bike: 'United 125 (KHI-7128)' },
  { name: 'Hamza Farooq', phone: '+92 345 8820194', bike: 'Super Power (KHI-1092)' },
];

function getCardBrand(num) {
  const clean = num.replace(/\s+/g, '');
  if (/^4/.test(clean)) {
    return {
      name: 'VISA',
      bg: 'linear-gradient(135deg, #1c1917 0%, #292524 50%, #121110 100%)',
    };
  }
  if (/^(5[1-5]|2[2-7])/.test(clean)) {
    return {
      name: 'MASTERCARD',
      bg: 'linear-gradient(135deg, #27272a 0%, #3f3f46 50%, #18181b 100%)',
    };
  }
  if (/^506/.test(clean)) {
    return {
      name: 'PAYPAK',
      bg: 'linear-gradient(135deg, #1c1917 0%, #292524 50%, #0c0a09 100%)',
    };
  }
  return {
    name: 'VISA',
    bg: 'linear-gradient(135deg, #1c1917 0%, #292524 50%, #121110 100%)',
  };
}

function BrandBadgeSvg({ brandName }) {
  if (brandName === 'MASTERCARD') {
    return (
      <svg
        viewBox="0 0 36 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '32px', height: '20px', display: 'block', borderRadius: '3px' }}
      >
        <rect width="36" height="22" rx="3" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="0.8" />
        <circle cx="14" cy="11" r="6.5" fill="#EB001B" />
        <circle cx="22" cy="11" r="6.5" fill="#F79E1B" />
        <path d="M18 6.45a6.5 6.5 0 0 0 0 9.1 6.5 6.5 0 0 0 0-9.1z" fill="#FF5F00" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 36 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '32px', height: '20px', display: 'block', borderRadius: '3px' }}
    >
      <rect width="36" height="22" rx="3" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="0.8" />
      <path
        d="M14.5 15.8l1.8-10.7h2.8l-1.8 10.7h-2.8zm8.2-10.5c-.6-.2-1.5-.4-2.6-.4-2.8 0-4.8 1.5-4.8 3.6 0 1.6 1.4 2.5 2.5 3 .1.6 1.5.9 1.5 1.4 0 .7-.9 1-1.7 1-1.1 0-1.7-.2-2.6-.6l-.4-.2-.4 2.1c.6.2 1.7.5 2.8.5 3 0 5-1.5 5-3.7 0-1.2-.8-2.3-2.5-3-1-.5-1.7-.9-1.7-1.5 0-.5.6-1 1.7-1 .9 0 1.6.2 2.1.5l.2.1.4-1.8zm6.5 5.2l1.4-3.7.8 3.7h-2.2zm3.2 5.3l-2-9.6c-.1-.5-.5-.7-.9-.7h-3.5c-.3 0-.6.1-.7.5l-3.9 9.8h3l.6-1.6h3.6l.3 1.6h2.6zm-18.8-10.7l-2.7 7.3-.3-1.5c-.5-1.7-2-3.5-3.7-4.4l2.5 9.2h3l4.5-10.6h-3.3z"
        fill="#1434CB"
      />
      <path d="M8.7 5.1h-4.7l-.1.5c3.7.9 6.1 3.2 7.1 5.9l-1-5.3c-.2-.8-.7-1.1-1.3-1.1z" fill="#F7B600" />
    </svg>
  );
}

export default function PaymentPage() {
  const navigate = useNavigate();
  const {
    cart,
    appliedPromo,
    totalItems,
    subtotal,
    deliveryFee,
    discountAmount,
    grandTotal,
    clearCart,
  } = useCart();
  const { location: selectedArea, manualAddress } = useLocationContext();
  const { createOrder } = useOrders();
  const { showToast } = useToast();

  const [cardHolder, setCardHolder] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [saveCard, setSaveCard] = useState(true);
  const [isCvvFocused, setIsCvvFocused] = useState(false);

  const [procStage, setProcStage] = useState(0); // 0 = hidden, 1..3 = steps
  const timersRef = useRef([]);
  const isCompletingOrderRef = useRef(false);

  const cleanLoc = useMemo(() => {
    const raw = selectedArea || 'Clifton, Karachi';
    return raw.replace(/^Karachi\s*—\s*/i, '').trim() || 'Clifton, Karachi';
  }, [selectedArea]);

  // Apply payment-body class to <body> matching pages/payment.html
  useEffect(() => {
    document.body.classList.add('payment-body');
    return () => {
      document.body.classList.remove('payment-body');
    };
  }, []);

  // Redirect back to cart if cart is empty (unless order just completed)
  useEffect(() => {
    if (cart.length === 0 && !isCompletingOrderRef.current) {
      showToast({ text: 'No items in cart. Redirecting...', icon: 'shopping_cart', type: 'info' });
      const redirectTimer = setTimeout(() => {
        navigate('/cart', { replace: true });
      }, 1200);
      return () => clearTimeout(redirectTimer);
    }
    return undefined;
  }, [cart.length, navigate, showToast]);

  // Clear pending payment timers on unmount
  useEffect(() => {
    const activeTimers = timersRef.current;
    return () => {
      activeTimers.forEach((t) => clearTimeout(t));
    };
  }, []);

  const rawDigits = cardNumber.replace(/\s+/g, '');
  const brand = useMemo(() => getCardBrand(rawDigits), [rawDigits]);

  const previewCardDigits = useMemo(() => {
    if (!rawDigits) return '•••• •••• •••• ••••';
    let out = '';
    for (let i = 0; i < 16; i += 1) {
      if (i > 0 && i % 4 === 0) out += ' ';
      out += i < rawDigits.length ? rawDigits[i] : '•';
    }
    return out;
  }, [rawDigits]);

  const handleCardNumberInput = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    const parts = [];
    for (let i = 0; i < digits.length; i += 4) {
      parts.push(digits.slice(i, i + 4));
    }
    setCardNumber(parts.join(' '));
  };

  const handleExpiryInput = (val) => {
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

  const fillDemoVisa = () => {
    setCardHolder('Muhammad Wasif');
    setCardNumber('4242 4242 4242 4242');
    setCardExpiry('12/28');
    setCardCvv('888');
    showToast({ text: 'Demo Visa Card autofilled!', icon: 'credit_card', type: 'success' });
  };

  const fillDemoMastercard = () => {
    setCardHolder('KhaLo Karachi User');
    setCardNumber('5555 4444 3333 2222');
    setCardExpiry('08/29');
    setCardCvv('543');
    showToast({ text: 'Demo Mastercard autofilled!', icon: 'credit_card', type: 'success' });
  };

  const finalizeOrderAndRedirect = (orderPayload) => {
    isCompletingOrderRef.current = true;
    const saved = createOrder(orderPayload);
    clearCart();
    navigate(`/cart?track=${encodeURIComponent(saved.id)}`, { replace: true });
  };

  const placeCodOrderDirectly = () => {
    const confirmed = window.confirm(
      'Switch to Cash on Delivery (COD)? You will pay the rider in cash at your doorstep.'
    );
    if (!confirmed) return;

    const detailedLoc = manualAddress ? `${cleanLoc} • ${manualAddress}` : cleanLoc;
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const assignedRider = RIDERS_POOL[Math.floor(Math.random() * RIDERS_POOL.length)];

    finalizeOrderAndRedirect({
      id: `#KL-${randomNum}`,
      placedAt: Date.now(),
      durationSec: 30 * 60,
      step: 1,
      statusText: 'Order Placed & Confirmed',
      statusSub: 'Received by KhaLo Kitchen (Cash on Delivery)',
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
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      eta: '30 mins',
      countdownText: '30:00',
      rider: assignedRider,
      paymentMethod: 'Cash on Delivery (COD)',
      paymentStatus: 'Pending (COD)',
    });
  };

  const handleSubmitCardPayment = (e) => {
    e.preventDefault();
    const nameVal = cardHolder.trim();
    const expVal = cardExpiry.trim();
    const cvvVal = cardCvv.trim();

    if (!nameVal || nameVal.length < 3) {
      showToast({ text: 'Please enter the full cardholder name.', icon: 'error', type: 'error' });
      return;
    }
    if (!rawDigits || rawDigits.length < 15) {
      showToast({ text: 'Please enter a valid 16-digit card number.', icon: 'error', type: 'error' });
      return;
    }
    if (!/^\d{2}\/\d{2}$/.test(expVal)) {
      showToast({ text: 'Please enter a valid expiry date (MM/YY).', icon: 'error', type: 'error' });
      return;
    }
    if (cvvVal.length < 3) {
      showToast({ text: 'Please enter a valid 3 or 4 digit CVV.', icon: 'error', type: 'error' });
      return;
    }

    setProcStage(1);
    const t1 = setTimeout(() => {
      setProcStage(2);
      const t2 = setTimeout(() => {
        setProcStage(3);
        const t3 = setTimeout(() => {
          const last4 = rawDigits.slice(-4);
          const detailedLoc = manualAddress ? `${cleanLoc} • ${manualAddress}` : cleanLoc;
          const randomNum = Math.floor(10000 + Math.random() * 90000);
          const assignedRider = RIDERS_POOL[Math.floor(Math.random() * RIDERS_POOL.length)];

          finalizeOrderAndRedirect({
            id: `#KL-${randomNum}`,
            placedAt: Date.now(),
            durationSec: 30 * 60,
            step: 1,
            statusText: 'Order Placed & Confirmed',
            statusSub: `Payment Received via ${brand.name} ending in ${last4}`,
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
            createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            eta: '30 mins',
            countdownText: '30:00',
            rider: assignedRider,
            paymentMethod: `Debit / Credit Card (${brand.name} •••• ${last4})`,
            paymentStatus: 'PAID',
            cardBrand: brand.name,
            cardLast4: last4,
            transactionId: `TXN-${Date.now()}`,
          });
        }, 900);
        timersRef.current.push(t3);
      }, 900);
      timersRef.current.push(t2);
    }, 800);
    timersRef.current.push(t1);
  };

  return (
    <>
      <header className="payment-header">
        <div className="payment-header-inner">
          <div className="payment-brand">
            <Link to="/home" aria-label="KhaLo Home">
              <img
                src={resolveAssetPath('assets/khalo_logo_clean.png')}
                alt="KhaLo Logo"
              />
            </Link>
            <div className="ssl-badge">
              <span className="material-symbols-outlined">lock</span>
              <span>256-Bit SSL Encrypted</span>
            </div>
          </div>

          <Link to="/cart" className="btn-back-cart">
            <span className="material-symbols-outlined">arrow_back</span>
            <span>Back to Cart</span>
          </Link>
        </div>
      </header>

      <main className="payment-main">
        <div className="payment-grid">
          {/* Left: Payment Gateway Card */}
          <section className="payment-gateway-card">
            <div className="gateway-header">
              <h1>Complete Your Payment</h1>
              <p>Fast, secure Karachi online food checkout</p>
            </div>

            <div className="payment-mode-tabs">
              <button type="button" className="mode-tab is-active">
                <span className="material-symbols-outlined">credit_card</span>
                <span>Credit / Debit Card</span>
              </button>
              <button
                type="button"
                id="tab-cod-mode"
                className="mode-tab"
                onClick={placeCodOrderDirectly}
              >
                <span className="material-symbols-outlined">payments</span>
                <span>Switch to COD</span>
              </button>
            </div>

            {/* Interactive Virtual Card */}
            <div className="virtual-card-wrap">
              <div
                id="virtual-card-element"
                className="virtual-card"
                style={{
                  background: brand.bg,
                  transform: isCvvFocused ? 'rotateY(10deg) scale(1.02)' : 'none',
                }}
              >
                <div className="vc-top-row">
                  <div className="vc-chip"></div>
                  <div id="card-preview-brand" className="vc-brand">
                    <BrandBadgeSvg brandName={brand.name} />
                  </div>
                </div>

                <div id="card-preview-number" className="vc-number">
                  {previewCardDigits}
                </div>

                <div className="vc-bottom-row">
                  <div>
                    <span className="vc-label">CARD HOLDER</span>
                    <div id="card-preview-holder" className="vc-value">
                      {cardHolder.trim() ? cardHolder.trim().toUpperCase() : 'YOUR NAME'}
                    </div>
                  </div>
                  <div>
                    <span className="vc-label">EXPIRES</span>
                    <div id="card-preview-expiry" className="vc-value">
                      {cardExpiry || 'MM/YY'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Demo Fill */}
            <div className="demo-fill-row">
              <span>Quick Test Cards:</span>
              <button
                type="button"
                id="btn-fill-visa"
                className="btn-demo-card"
                onClick={fillDemoVisa}
              >
                Fill Demo Visa
              </button>
              <button
                type="button"
                id="btn-fill-mastercard"
                className="btn-demo-card"
                onClick={fillDemoMastercard}
              >
                Fill Demo Mastercard
              </button>
            </div>

            {/* Card Payment Form */}
            <form id="card-payment-form" className="card-form" onSubmit={handleSubmitCardPayment}>
              <div className="form-group">
                <label htmlFor="card-holder-input">Cardholder Name</label>
                <input
                  id="card-holder-input"
                  type="text"
                  placeholder="e.g. Muhammad Wasif"
                  value={cardHolder}
                  onChange={(e) => setCardHolder(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="card-number-input">Card Number</label>
                <div className="input-with-brand">
                  <input
                    id="card-number-input"
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    value={cardNumber}
                    onChange={(e) => handleCardNumberInput(e.target.value)}
                    required
                  />
                  <span
                    id="input-brand-indicator"
                    className={`input-brand-indicator${rawDigits ? ' is-visible' : ''}`}
                    style={{ background: 'transparent', padding: 0 }}
                  >
                    {rawDigits && <BrandBadgeSvg brandName={brand.name} />}
                  </span>
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="card-expiry-input">Expiry Date</label>
                  <input
                    id="card-expiry-input"
                    type="text"
                    placeholder="MM/YY"
                    maxLength={5}
                    value={cardExpiry}
                    onChange={(e) => handleExpiryInput(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="card-cvv-input">CVV / CVC</label>
                  <input
                    id="card-cvv-input"
                    type="password"
                    placeholder="123"
                    maxLength={4}
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    onFocus={() => setIsCvvFocused(true)}
                    onBlur={() => setIsCvvFocused(false)}
                    required
                  />
                </div>
              </div>

              <label className="save-card-row">
                <input
                  id="save-card-checkbox"
                  type="checkbox"
                  checked={saveCard}
                  onChange={(e) => setSaveCard(e.target.checked)}
                />
                <span>Securely save this card for faster future KhaLo orders</span>
              </label>

              <button
                type="submit"
                id="btn-submit-pay"
                className="btn-submit-pay"
                disabled={procStage > 0}
              >
                <span className="material-symbols-outlined">lock</span>
                <span id="btn-pay-text">
                  Pay Rs. {grandTotal.toLocaleString()} Securely
                </span>
              </button>

              <button
                type="button"
                id="btn-fallback-cod"
                className="btn-fallback-cod"
                onClick={placeCodOrderDirectly}
              >
                Prefer Cash on Delivery instead? Click here
              </button>
            </form>
          </section>

          {/* Right: Order Sidebar */}
          <aside className="order-sidebar-card">
            <div className="sidebar-header">
              <h2>Order Summary</h2>
              <span id="sidebar-items-count" className="sidebar-count-pill">
                {totalItems} {totalItems === 1 ? 'dish' : 'dishes'}
              </span>
            </div>

            <div className="sidebar-dest-box">
              <span className="material-symbols-outlined">location_on</span>
              <div>
                <strong id="sidebar-dest-location">{cleanLoc}</strong>
                <p id="sidebar-dest-notes">
                  {manualAddress
                    ? `Delivery note: ${manualAddress}`
                    : 'Direct doorstep delivery'}
                </p>
              </div>
            </div>

            <div className="sidebar-items-list" id="sidebar-items-list">
              {cart.map((it) => {
                const dishName = it.title || it.name || it.item || 'Delicious Dish';
                const qty = parseInt(it.quantity, 10) || 1;
                const price =
                  typeof it.price === 'number'
                    ? it.price
                    : parseInt(String(it.price).replace(/[^0-9]/g, ''), 10) || 0;

                return (
                  <div key={it.id} className="sidebar-item-row">
                    <img
                      className="sidebar-item-thumb"
                      src={resolveAssetPath(
                        it.image || 'assets/Special Shahi Dum Biryani.jpg'
                      )}
                      alt={dishName}
                      onError={(e) => {
                        e.currentTarget.src = resolveAssetPath('assets/khalo_logo_clean.png');
                      }}
                    />
                    <div className="sidebar-item-details">
                      <div className="sidebar-item-name">{dishName}</div>
                      <div className="sidebar-item-qty">Qty: {qty}</div>
                    </div>
                    <div className="sidebar-item-price">
                      Rs. {(price * qty).toLocaleString()}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="sidebar-bill">
              <div className="bill-row">
                <span>Subtotal</span>
                <span id="bill-subtotal">Rs. {subtotal.toLocaleString()}</span>
              </div>
              <div className="bill-row">
                <span>Delivery Fee</span>
                <span
                  id="bill-delivery"
                  style={{ color: deliveryFee === 0 ? '#10b981' : 'inherit' }}
                >
                  {deliveryFee === 0 ? 'FREE' : `Rs. ${deliveryFee}`}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="bill-row discount" id="bill-discount-row">
                  <span>Promo Discount</span>
                  <span id="bill-discount">-Rs. {discountAmount.toLocaleString()}</span>
                </div>
              )}
              <div className="bill-divider"></div>
              <div className="bill-row total">
                <span>Total Payable</span>
                <strong id="bill-grand-total">Rs. {grandTotal.toLocaleString()}</strong>
              </div>
            </div>

            <div className="eta-pill">
              <span className="material-symbols-outlined">schedule</span>
              <span>Estimated Delivery: 25–35 mins</span>
            </div>
          </aside>
        </div>
      </main>

      {/* 3D-Secure Processing Overlay */}
      {procStage > 0 && (
        <div
          id="payment-processing-overlay"
          className="payment-processing-overlay is-open"
          role="dialog"
          aria-modal="true"
        >
          <div className="processing-box">
            <div className="processing-spinner"></div>
            <h2 id="processing-title-text">
              {procStage === 1 && 'Verifying Card Details...'}
              {procStage === 2 && 'Authorizing with Bank (3D Secure)...'}
              {procStage >= 3 && 'Payment Approved!'}
            </h2>
            <p id="processing-desc-text">
              {procStage === 1 && 'Connecting securely to KhaLo encrypted payment server.'}
              {procStage === 2 && 'Confirming transaction authorization with your issuing bank.'}
              {procStage >= 3 && 'Confirming your feast with KhaLo Kitchen...'}
            </p>

            <div className="processing-steps">
              <div className={`proc-step${procStage >= 1 ? ' is-active' : ''}${procStage > 1 ? ' is-done' : ''}`}>
                <span className="material-symbols-outlined">credit_score</span>
                <span>Card Check</span>
              </div>
              <div className={`proc-step${procStage >= 2 ? ' is-active' : ''}${procStage > 2 ? ' is-done' : ''}`}>
                <span className="material-symbols-outlined">verified_user</span>
                <span>3D Secure</span>
              </div>
              <div className={`proc-step${procStage >= 3 ? ' is-active is-done' : ''}`}>
                <span className="material-symbols-outlined">restaurant</span>
                <span>Order Confirmed</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <Toast />
    </>
  );
}
