import '../styles/pages/support.css';

export default function SupportPage() {
  const handleOpenWhatsApp = () => {
    window.open('https://wa.me/923000000000', '_blank', 'noopener,noreferrer');
  };

  return (
    <main>
      <section className="support-hero">
        <div className="support-hero-badge">
          <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
            support_agent
          </span>
          <span>24/7 KhaLo Live Support</span>
        </div>
        <h1 className="support-hero-title">
          How can we <span>help you</span> today?
        </h1>
        <p className="support-hero-desc">
          Fastest assistance for active Karachi deliveries, rider updates, coupon codes, and kitchen
          cancellations.
        </p>
      </section>

      {/* Support Quick Topic Cards */}
      <div className="support-cards-grid">
        <div className="support-card" data-chat-trigger="true" role="button" tabIndex={0}>
          <div>
            <div className="support-card-icon">
              <span className="material-symbols-outlined">radar</span>
            </div>
            <h3>Where is my order?</h3>
            <p>
              Real-time ETA and status updates for ongoing handi, biryani, or fast-food deliveries.
            </p>
          </div>
          <span className="support-card-action">Track in Chat &rarr;</span>
        </div>

        <div className="support-card" data-chat-trigger="true" role="button" tabIndex={0}>
          <div>
            <div className="support-card-icon">
              <span className="material-symbols-outlined">cancel</span>
            </div>
            <h3>Cancel Order</h3>
            <p>
              Free instant cancellation within 5 minutes of order placement before cooking begins.
            </p>
          </div>
          <span className="support-card-action">Ask Cancellation &rarr;</span>
        </div>

        <div className="support-card" data-chat-trigger="true" role="button" tabIndex={0}>
          <div>
            <div className="support-card-icon">
              <span className="material-symbols-outlined">local_offer</span>
            </div>
            <h3>KHALO50 Promo</h3>
            <p>
              Use code KHALO50 on cart checkout for up to 50% discount on authentic desi meals.
            </p>
          </div>
          <span className="support-card-action">View Offers &rarr;</span>
        </div>

        <div
          className="support-card"
          role="button"
          tabIndex={0}
          onClick={handleOpenWhatsApp}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') handleOpenWhatsApp();
          }}
        >
          <div>
            <div
              className="support-card-icon"
              style={{ background: '#eef8f1', color: '#16a34a' }}
            >
              <span className="material-symbols-outlined">phone_in_talk</span>
            </div>
            <h3>WhatsApp Hotline</h3>
            <p>
              Talk directly with our Karachi dispatch team for urgent modifications or delays.
            </p>
          </div>
          <span className="support-card-action" style={{ color: '#16a34a' }}>
            +92-300-000-0000 &rarr;
          </span>
        </div>
      </div>

      {/* Live Chat Banner Callout */}
      <div style={{ padding: '0 1.5rem' }}>
        <div className="chat-launch-banner">
          <div>
            <h2
              style={{
                fontSize: '1.5rem',
                fontWeight: 800,
                margin: '0 0 0.5rem',
                color: '#ffffff',
              }}
            >
              Need Instant Support?
            </h2>
            <p style={{ margin: 0, color: '#a1a1aa', fontSize: '0.95rem' }}>
              Our AI Chatbot Assistant is live on the bottom-right corner of your screen.
            </p>
          </div>
          <button type="button" className="chat-launch-btn" data-chat-trigger="true">
            <span className="material-symbols-outlined">chat</span>
            <span>Open Chat Assistant</span>
          </button>
        </div>
      </div>
    </main>
  );
}
