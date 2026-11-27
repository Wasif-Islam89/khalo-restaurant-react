import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useOrders } from '../../context/OrderContext';
import '../../styles/components/floating-chat.css';

const ORDER_STAGES = {
  1: 'Confirmed',
  2: 'Cooking in Kitchen',
  3: 'On the Way',
  4: 'Delivered',
};

const QUICK_CHIPS = [
  {
    query: 'Where is my order?',
    label: 'Where is my order?',
    icon: 'radar',
    color: '#ff6b35',
  },
  {
    query: 'Can I cancel my order?',
    label: 'Can I cancel?',
    icon: 'cancel',
    color: '#ef4444',
  },
  {
    query: 'Promo code KHALO50',
    label: 'KHALO50 Code',
    icon: 'local_offer',
    color: '#16a34a',
  },
  {
    query: 'Rider delay',
    label: 'Rider delay',
    icon: 'two_wheeler',
    color: '#0284c7',
  },
];

const INITIAL_BOT_MESSAGE = {
  id: 'welcome',
  role: 'bot',
  type: 'welcome',
};

export default function FloatingChat() {
  const { activeOrder } = useOrders();
  const { search, hash } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([INITIAL_BOT_MESSAGE]);

  const bodyRef = useRef(null);
  const inputRef = useRef(null);
  const replyTimerRef = useRef(null);

  useEffect(() => {
    const params = new URLSearchParams(search);
    if (params.get('openChat') === '1' || hash === '#chat') {
      const t = setTimeout(() => {
        setIsOpen(true);
      }, 300);
      return () => clearTimeout(t);
    }
  }, [search, hash]);

  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 250);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  useEffect(() => {
    function handleTriggerClick(e) {
      const target = e.target.closest(
        '.footer-help-trigger, a[href*="help-center"], [data-chat-trigger]'
      );
      if (target) {
        e.preventDefault();
        setIsOpen(true);
      }
    }
    document.addEventListener('click', handleTriggerClick);
    return () => {
      document.removeEventListener('click', handleTriggerClick);
      if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    };
  }, []);

  const resolveResponseType = (query) => {
    const text = query.toLowerCase().trim();
    if (
      text.includes('where is my order') ||
      text.includes('track') ||
      text.includes('status') ||
      text.includes('kahan') ||
      text.includes('eta')
    ) {
      return 'order';
    }
    if (text.includes('cancel') || text.includes('khatam') || text.includes('wapas')) {
      return 'cancel';
    }
    if (
      text.includes('promo') ||
      text.includes('khalo50') ||
      text.includes('discount') ||
      text.includes('coupon')
    ) {
      return 'promo';
    }
    if (
      text.includes('rider') ||
      text.includes('delay') ||
      text.includes('late') ||
      text.includes('deri')
    ) {
      return 'rider';
    }
    if (text.includes('halal') || text.includes('hygiene') || text.includes('safai')) {
      return 'halal';
    }
    if (
      text.includes('location') ||
      text.includes('area') ||
      text.includes('coverage') ||
      text.includes('clifton') ||
      text.includes('dha') ||
      text.includes('gulshan')
    ) {
      return 'coverage';
    }
    if (
      text.includes('mood') ||
      text.includes('recommend') ||
      text.includes('find my meal') ||
      text.includes('kya khaon')
    ) {
      return 'mood';
    }
    return 'default';
  };

  const handleSend = (rawText) => {
    const clean = String(rawText || '').trim();
    if (!clean || isTyping) return;

    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: clean };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    replyTimerRef.current = setTimeout(() => {
      const replyType = resolveResponseType(clean);
      setMessages((prev) => [
        ...prev,
        { id: `b-${Date.now()}`, role: 'bot', type: replyType },
      ]);
      setIsTyping(false);
    }, 500);
  };

  const renderBotContent = (msg) => {
    switch (msg.type) {
      case 'welcome':
        return (
          <>
            Assalam-o-Alaikum! 👋 Need help with your order, rider tracking, or menu choice? Tap a
            quick question below or ask me anything!
          </>
        );
      case 'order':
        if (!activeOrder) {
          return (
            <>
              <strong>No Active Order Found</strong>
              <br />
              You don&apos;t have an active order right now.
              <br />
              <Link
                to="/home#popular"
                style={{ color: '#ff6b35', fontWeight: 700, textDecoration: 'underline' }}
              >
                View Today&apos;s Hot Menu &rarr;
              </Link>
            </>
          );
        }
        return (
          <>
            <strong>
              Order #{activeOrder.orderId || activeOrder.id || 'KHL-9204'} (
              {ORDER_STAGES[activeOrder.step] || 'Processing'})
            </strong>
            <br />
            📍 {activeOrder.location || 'Karachi'}
            <br />
            ⏱️ ETA: {activeOrder.eta || '25-35 mins'}
            <br />
            💰 Total: PKR {Number(activeOrder.grandTotal ?? activeOrder.total ?? 0).toLocaleString()} (COD)
            <br />
            <Link
              to="/cart"
              style={{
                display: 'inline-block',
                marginTop: '4px',
                color: '#ff6b35',
                fontWeight: 700,
                textDecoration: 'underline',
              }}
            >
              Open Live Tracking &rarr;
            </Link>
          </>
        );
      case 'cancel':
        return (
          <>
            <strong>KhaLo Cancellation Policy:</strong>
            <br />
            • You can cancel free of charge within <strong>5 minutes</strong> of placing (before
            kitchen cooking begins).
            <br />• Urgent kitchen support: <strong>+92-300-000-0000</strong>.
          </>
        );
      case 'promo':
        return (
          <>
            <strong>🎉 Special Discount Code:</strong>
            <br />
            Use <strong style={{ color: '#ff6b35' }}>KHALO50</strong> on the Cart checkout screen
            for <strong>50% OFF</strong> (up to PKR 250 off)!
          </>
        );
      case 'rider':
        return (
          <>
            <strong>Delivery &amp; Rider Support:</strong>
            <br />
            Standard delivery duration is 30–40 mins across Karachi.
            <br />
            WhatsApp dispatch captain:{' '}
            <a
              href="https://wa.me/923000000000"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#16a34a', fontWeight: 700 }}
            >
              +92-300-000-0000
            </a>
            .
          </>
        );
      case 'halal':
        return (
          <>
            <strong>100% Halal &amp; Tamper-Proof:</strong>
            <br />
            • Certified 100% Halal fresh meats.
            <br />• Dispatched with signature red tamper-evident safety seals.
          </>
        );
      case 'coverage':
        return (
          <>
            <strong>Karachi Coverage:</strong>
            <br />
            Delivering hot food to Clifton, DHA, Gulshan-e-Iqbal, Johar, North Nazimabad, PECHS,
            Saddar, and nearby sectors!
          </>
        );
      case 'mood':
        return (
          <>
            <strong>AI Food Matchmaker:</strong>
            <br />
            Check out our interactive{' '}
            <Link
              to="/find-my-meal"
              style={{ color: '#ff6b35', fontWeight: 700, textDecoration: 'underline' }}
            >
              Find My Meal Quiz
            </Link>{' '}
            to get dishes matched to your craving!
          </>
        );
      default:
        return (
          <>
            Thank you for asking! For order tracking, visit{' '}
            <Link to="/cart" style={{ color: '#ff6b35', fontWeight: 700 }}>
              Cart
            </Link>
            , or browse hot dishes on our{' '}
            <Link to="/menu" style={{ color: '#ff6b35', fontWeight: 700 }}>
              Menu
            </Link>
            . Support line: <strong>+92-300-000-0000</strong>.
          </>
        );
    }
  };

  return (
    <div id="khalo-chat-widget-root">
      <button
        type="button"
        id="khalo-floating-chat-trigger"
        className="khalo-floating-chat-btn"
        aria-label="Open KhaLo Live Chat Assistant"
        title="Chat with KhaLo Support"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <div className="khalo-chat-icon-wrap">
          <span className="material-symbols-outlined" style={{ fontSize: '1.15rem' }}>
            support_agent
          </span>
        </div>
        <span className="khalo-floating-chat-label">Need Help?</span>
      </button>

      <div
        id="khalo-floating-chat-popup"
        className={`khalo-chat-popup${isOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="KhaLo Live Support"
      >
        <div className="khalo-chat-popup-header">
          <div className="khalo-chat-header-identity">
            <div className="khalo-chat-mini-avatar">
              <span className="material-symbols-outlined" style={{ fontSize: '1.15rem' }}>
                smart_toy
              </span>
            </div>
            <div>
              <strong className="khalo-chat-header-title">KhaLo Instant Support</strong>
              <div className="khalo-chat-header-status">
                <span>Karachi Culinary Hub</span>
              </div>
            </div>
          </div>
          <div className="khalo-chat-header-tools">
            <button
              type="button"
              className="khalo-chat-tool-btn"
              id="khalo-chat-close-btn"
              title="Close Chat"
              aria-label="Close Chat"
              onClick={() => setIsOpen(false)}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
                close
              </span>
            </button>
          </div>
        </div>

        <div className="khalo-chat-popup-body" id="khalo-chat-popup-body" ref={bodyRef}>
          {messages.map((msg) => (
            <div key={msg.id} className={`khalo-chat-msg ${msg.role}`}>
              {msg.role === 'bot' && (
                <div
                  className="khalo-chat-mini-avatar"
                  style={{ width: '28px', height: '28px', fontSize: '0.9rem' }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>
                    smart_toy
                  </span>
                </div>
              )}
              <div className="khalo-chat-bubble">
                {msg.role === 'bot' ? renderBotContent(msg) : msg.text}
              </div>
            </div>
          ))}
        </div>

        <div className="khalo-chat-popup-chips" id="khalo-chat-popup-chips">
          {QUICK_CHIPS.map((chip) => (
            <button
              key={chip.query}
              type="button"
              className="khalo-chip-item"
              data-q={chip.query}
              onClick={() => handleSend(chip.query)}
            >
              <span
                className="material-symbols-outlined"
                style={{ fontSize: '13px', color: chip.color }}
              >
                {chip.icon}
              </span>
              {chip.label}
            </button>
          ))}
        </div>

        <div className="khalo-chat-popup-inputbar">
          <input
            ref={inputRef}
            type="text"
            id="khalo-popup-input"
            className="khalo-chat-field"
            placeholder="Ask KhaLo Assistant..."
            autoComplete="off"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleSend(inputValue);
              }
            }}
          />
          <button
            type="button"
            id="khalo-popup-submit"
            className="khalo-chat-submit-btn"
            aria-label="Send"
            onClick={() => handleSend(inputValue)}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '1.15rem' }}>
              send
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
