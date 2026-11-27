import { Link } from 'react-router-dom';
import '../styles/pages/privacy-policy.css';

export default function PrivacyPolicyPage() {
  return (
    <main className="policy-page-main">
      <div className="container">
        {/* Header */}
        <div className="policy-header">
          <div className="policy-eyebrow">
            <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>
              security
            </span>
            <span>Legal &amp; Data Transparency</span>
          </div>
          <h1 className="policy-title">Privacy Policy</h1>
          <p className="policy-sub">
            At KhaLo, we value your trust. We are committed to safeguarding your personal data,
            delivery addresses, and payment details across all our Karachi operations.
          </p>
          <span className="policy-meta-pill">
            <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>
              calendar_today
            </span>
            <span>Effective Date: October 2026 • Karachi, Pakistan</span>
          </span>
        </div>

        {/* Quick Section Anchor Links */}
        <div className="policy-toc-bar" aria-label="Jump to section">
          <a href="#collect" className="policy-toc-btn">
            1. Information We Collect
          </a>
          <a href="#usage" className="policy-toc-btn">
            2. How We Use Data
          </a>
          <a href="#location" className="policy-toc-btn">
            3. Karachi Delivery Tracking
          </a>
          <a href="#sharing" className="policy-toc-btn">
            4. Rider &amp; Kitchen Sharing
          </a>
          <a href="#security" className="policy-toc-btn">
            5. Payment &amp; Security
          </a>
          <a href="#contact" className="policy-toc-btn">
            6. Contact Data Team
          </a>
        </div>

        {/* SIGNATURE RAINBOW BORDER POLICY BOX */}
        <article className="policy-box-card">
          {/* Top Document Status Strip */}
          <div className="policy-summary-strip">
            <div className="policy-summary-left">
              <div className="policy-summary-icon">
                <span className="material-symbols-outlined">verified_user</span>
              </div>
              <div>
                <strong>Official KhaLo Food Services Policy</strong>
                <span>
                  Applies to all KhaLo web apps, meal finder tools &amp; ordering services in
                  Pakistan.
                </span>
              </div>
            </div>
            <button
              type="button"
              className="policy-download-btn"
              onClick={() => window.print()}
            >
              <span className="material-symbols-outlined">print</span>
              <span>Print Policy</span>
            </button>
          </div>

          {/* Section 1 */}
          <section className="policy-section" id="collect">
            <h2 className="policy-section-heading">
              <span className="policy-section-num">01</span>
              <span>Information We Collect</span>
            </h2>
            <p className="policy-p">
              When you explore dishes, match cravings on <em>Find My Meal</em>, or place an order
              for hot handis and burgers through KhaLo, we collect necessary information to fulfill
              your meal seamlessly:
            </p>
            <ul className="policy-list">
              <li>
                <span className="material-symbols-outlined policy-bullet-icon">check_circle</span>
                <span>
                  <strong>Account &amp; Contact Details:</strong> Name, mobile phone number (for
                  rider dispatch and order verification via SMS/WhatsApp), and email address.
                </span>
              </li>
              <li>
                <span className="material-symbols-outlined policy-bullet-icon">check_circle</span>
                <span>
                  <strong>Delivery Address &amp; Neighborhood:</strong> Building, street, gate code,
                  and neighborhood choice (such as Clifton, DHA, Gulshan-e-Iqbal, PECHS,
                  Nazimabad).
                </span>
              </li>
              <li>
                <span className="material-symbols-outlined policy-bullet-icon">check_circle</span>
                <span>
                  <strong>Meal Preferences &amp; Cravings:</strong> Liked dishes in Favorites, spice
                  level preferences, budget choices, and dietary notes added to your order cart.
                </span>
              </li>
            </ul>
          </section>

          {/* Section 2 */}
          <section className="policy-section" id="usage">
            <h2 className="policy-section-heading">
              <span className="policy-section-num">02</span>
              <span>How We Use Your Information</span>
            </h2>
            <p className="policy-p">
              We do not sell, rent, or trade your personal data with third-party advertisers. Your
              information is used strictly to power your dining experience:
            </p>
            <ul className="policy-list">
              <li>
                <span className="material-symbols-outlined policy-bullet-icon">soup_kitchen</span>
                <span>
                  Fulfilling kitchen orders, cooking fresh handi biryanis, and timing meals to
                  arrive piping hot.
                </span>
              </li>
              <li>
                <span className="material-symbols-outlined policy-bullet-icon">moped</span>
                <span>
                  Assigning the nearest verified delivery rider (such as Tariq Khan) and calculating
                  accurate live arrival estimates.
                </span>
              </li>
              <li>
                <span className="material-symbols-outlined policy-bullet-icon">local_offer</span>
                <span>
                  Applying authorized discount vouchers (e.g., <code>KHALO50</code>) and verifying
                  loyalty perks.
                </span>
              </li>
            </ul>

            <div className="policy-callout policy-callout--green">
              <strong>No Unsolicited Spam Guarantee</strong>
              <p>
                KhaLo will never spam your phone. SMS notifications are strictly reserved for
                real-time order updates (Order Confirmed, Out for Delivery, Rider at Gate).
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section className="policy-section" id="location">
            <h2 className="policy-section-heading">
              <span className="policy-section-num">03</span>
              <span>Karachi Delivery Tracking &amp; Location Data</span>
            </h2>
            <p className="policy-p">
              To ensure your food is delivered fresh within 25–35 minutes, KhaLo utilizes local
              delivery hub routing across Karachi:
            </p>
            <p className="policy-p">
              Your neighborhood choice (saved in your local browser preferences) is used to display
              partner cloud kitchens within your immediate radius. We do not track your background
              GPS coordinates when the KhaLo website is closed.
            </p>
          </section>

          {/* Section 4 */}
          <section className="policy-section" id="sharing">
            <h2 className="policy-section-heading">
              <span className="policy-section-num">04</span>
              <span>Rider &amp; Kitchen Information Sharing</span>
            </h2>
            <p className="policy-p">
              To complete your order, limited necessary information is shared only with certified
              fulfillment partners:
            </p>
            <ul className="policy-list">
              <li>
                <span className="material-symbols-outlined policy-bullet-icon">check_circle</span>
                <span>
                  <strong>The Assigned Kitchen:</strong> Receives dish titles, special cooking
                  instructions (e.g., &quot;extra raita, mild spice&quot;), and order ticket number.
                  They do not receive your payment card numbers.
                </span>
              </li>
              <li>
                <span className="material-symbols-outlined policy-bullet-icon">check_circle</span>
                <span>
                  <strong>The Delivery Rider:</strong> Receives your delivery drop-off point and
                  contact number solely to call upon arrival at your gate or building lobby.
                </span>
              </li>
            </ul>
          </section>

          {/* Section 5 */}
          <section className="policy-section" id="security">
            <h2 className="policy-section-heading">
              <span className="policy-section-num">05</span>
              <span>Payment Safety &amp; Cash on Delivery</span>
            </h2>
            <p className="policy-p">
              KhaLo supports secure payment channels in Pakistan, including{' '}
              <strong>Cash on Delivery (COD)</strong> and Visa &amp; Mastercard debit/credit cards:
            </p>
            <div className="policy-callout">
              <strong>Bank-Grade Encryption</strong>
              <p>
                Digital transactions are handled through SBP-compliant payment gateways with 256-bit
                SSL encryption. KhaLo servers never store your raw CVV or card PIN numbers.
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section className="policy-section" id="contact">
            <h2 className="policy-section-heading">
              <span className="policy-section-num">06</span>
              <span>Contact Our Privacy Team</span>
            </h2>
            <p className="policy-p">
              If you wish to request deletion of your stored order history, update your contact
              details, or have questions regarding our data practices:
            </p>
            <ul className="policy-list">
              <li>
                <span className="material-symbols-outlined policy-bullet-icon">mail</span>
                <span>
                  Email: <strong>privacy@khalo.pk</strong>
                </span>
              </li>
              <li>
                <span className="material-symbols-outlined policy-bullet-icon">call</span>
                <span>
                  Hotline: <strong>+92-300-000-0000</strong> (Daily 10 AM – 4 AM)
                </span>
              </li>
              <li>
                <span className="material-symbols-outlined policy-bullet-icon">pin_drop</span>
                <span>
                  Headquarters: <strong>KhaLo Kitchens, Clifton Block 4, Karachi, Pakistan</strong>
                </span>
              </li>
            </ul>
          </section>

          {/* Card Footer */}
          <div className="policy-card-footer">
            <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-caption)' }}>
              © 2026 KhaLo Food Delivery. All rights reserved.
            </span>
            <div className="policy-card-footer-btns">
              <Link
                to="/terms-of-service"
                className="btn-secondary"
                style={{ fontSize: 'var(--font-size-xs)' }}
              >
                <span>Terms of Service</span>
                <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>
                  arrow_forward
                </span>
              </Link>
              <Link
                to="/home?openChat=1"
                className="btn-primary"
                style={{ fontSize: 'var(--font-size-xs)' }}
              >
                <span>Live Support Chat</span>
                <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>
                  support_agent
                </span>
              </Link>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
