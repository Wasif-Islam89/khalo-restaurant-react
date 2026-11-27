import { Link } from 'react-router-dom';
import '../styles/pages/terms-of-service.css';

export default function TermsOfServicePage() {
  return (
    <main className="policy-page-main">
      <div className="container">
        {/* Header */}
        <div className="policy-header">
          <div className="policy-eyebrow">
            <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>
              gavel
            </span>
            <span>Official User Agreement</span>
          </div>
          <h1 className="policy-title">Terms of Service</h1>
          <p className="policy-sub">
            Please read these terms carefully before ordering food or using delivery services from
            KhaLo across Karachi. By ordering, you agree to these transparent standards.
          </p>
          <span className="policy-meta-pill">
            <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>
              verified
            </span>
            <span>Effective Date: October 2026 • Karachi, Pakistan</span>
          </span>
        </div>

        {/* Quick TOC Pills */}
        <div className="policy-toc-bar" aria-label="Table of Contents">
          <a href="#acceptance" className="policy-toc-btn">
            1. Acceptance &amp; Eligibility
          </a>
          <a href="#ordering" className="policy-toc-btn">
            2. Orders &amp; Preparation
          </a>
          <a href="#pricing" className="policy-toc-btn">
            3. Pricing &amp; COD
          </a>
          <a href="#cancellation" className="policy-toc-btn">
            4. Cancellations &amp; Refunds
          </a>
          <a href="#quality" className="policy-toc-btn">
            5. Seal &amp; Quality Guarantee
          </a>
          <a href="#rider-safety" className="policy-toc-btn">
            6. Rider Conduct &amp; Safety
          </a>
          <a href="#disputes" className="policy-toc-btn">
            7. Dispute Resolution
          </a>
        </div>

        {/* Signature Rainbow Bordered Card Box */}
        <article className="policy-box-card">
          {/* Top Document Status Strip */}
          <div className="policy-summary-strip">
            <div className="policy-summary-left">
              <div className="policy-summary-icon">
                <span className="material-symbols-outlined">receipt_long</span>
              </div>
              <div>
                <strong>KhaLo Food Services Ordering Agreement</strong>
                <span>
                  Applies to all online orders, rider dispatches, and culinary services in Karachi.
                </span>
              </div>
            </div>
            <button
              type="button"
              className="policy-download-btn"
              onClick={() => window.print()}
            >
              <span className="material-symbols-outlined">print</span>
              <span>Print Terms</span>
            </button>
          </div>

          {/* Section 1 */}
          <section className="policy-section" id="acceptance">
            <h2 className="policy-section-heading">
              <span className="policy-section-num">01</span>
              <span>Acceptance of Terms &amp; Account Eligibility</span>
            </h2>
            <p className="policy-p">
              By accessing the KhaLo web platform, ordering online, or utilizing our direct rider
              dispatch services in Karachi, you enter into a legally binding contract with KhaLo
              Restaurant Services (Private) Limited.
            </p>
            <p className="policy-p">
              To place orders through KhaLo, you must be at least 16 years of age or supervised by
              an adult. You agree to provide genuine contact information (active Pakistani mobile
              phone number and accurate street address with landmark).
            </p>
            <div className="policy-callout">
              <strong>Verified Phone Number Requirement</strong>
              <p>
                To prevent fraudulent dispatch and food wastage, every first-time Cash on Delivery
                (COD) order may receive a rapid verification SMS or confirmation call before the
                handi is put on the flame.
              </p>
            </div>
          </section>

          {/* Section 2 */}
          <section className="policy-section" id="ordering">
            <h2 className="policy-section-heading">
              <span className="policy-section-num">02</span>
              <span>Food Ordering, Fresh Preparation &amp; Availability</span>
            </h2>
            <p className="policy-p">
              At KhaLo, we do not reheat pre-packed commercial containers. Every Handi, Biryani, BBQ
              Skewer, and Karahi is cooked fresh to order by our master chefs.
            </p>
            <ul className="policy-list">
              <li>
                <span className="material-symbols-outlined policy-bullet-icon">check_circle</span>
                <span>
                  <strong>Order Confirmation:</strong> An order is confirmed when you see the active
                  order tracking state and receive an order tracking ID (e.g.,{' '}
                  <code>KHL-9204</code>).
                </span>
              </li>
              <li>
                <span className="material-symbols-outlined policy-bullet-icon">check_circle</span>
                <span>
                  <strong>Preparation Window:</strong> Fresh cooking takes between 15 to 25 minutes
                  depending on dish complexity (e.g., slow-dum mutton handi vs. flame-grilled seekh
                  kabab).
                </span>
              </li>
              <li>
                <span className="material-symbols-outlined policy-bullet-icon">check_circle</span>
                <span>
                  <strong>Item Substitutions:</strong> If a specific seasonal dessert or fresh cut of
                  meat is sold out, our manager will call you immediately to suggest a complimentary
                  substitute or cancel without penalty.
                </span>
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="policy-section" id="pricing">
            <h2 className="policy-section-heading">
              <span className="policy-section-num">03</span>
              <span>Pricing, GST &amp; Cash on Delivery (COD) Obligations</span>
            </h2>
            <p className="policy-p">
              All prices shown on the menu are in Pakistani Rupees (PKR) and are inclusive of
              standard local taxes unless clearly specified otherwise in your cart summary.
            </p>

            <div className="policy-table-wrapper">
              <table className="policy-table">
                <thead>
                  <tr>
                    <th>Payment Method</th>
                    <th>Processing Fee</th>
                    <th>Terms &amp; Verification</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>Cash on Delivery (COD)</strong>
                    </td>
                    <td>PKR 0</td>
                    <td>Exact cash preferred. Rider carries change up to PKR 1,000.</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Visa &amp; Mastercard (Online &amp; Card)</strong>
                    </td>
                    <td>PKR 0</td>
                    <td>Secure online checkout via Visa or Mastercard.</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Credit / Debit Card (Doorstep POS)</strong>
                    </td>
                    <td>PKR 0</td>
                    <td>Subject to portable card terminal availability in your sector.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="policy-callout">
              <strong>COD Honesty Commitment</strong>
              <p>
                Placing a Cash on Delivery order creates a commitment to accept and pay for the
                order upon arrival. Wilful refusal of delivery after food has been prepared causes
                direct food wastage and will result in permanent blacklisting of the phone number
                and address across our Karachi network.
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section className="policy-section" id="cancellation">
            <h2 className="policy-section-heading">
              <span className="policy-section-num">04</span>
              <span>Cancellation Window &amp; Refund Policy</span>
            </h2>
            <p className="policy-p">
              Because our food is made fresh to order, cancellations are governed by strict
              operational milestones:
            </p>
            <ul className="policy-list">
              <li>
                <span className="material-symbols-outlined policy-bullet-icon">timer</span>
                <span>
                  <strong>Within 5 minutes of placing:</strong> Free instant cancellation via our
                  live chat assistant. Full cancellation permitted before cooking commences.
                </span>
              </li>
              <li>
                <span className="material-symbols-outlined policy-bullet-icon">block</span>
                <span>
                  <strong>After Kitchen Preparation Starts (Step 2 - Food Prep):</strong> Orders
                  cannot be cancelled once the tandoor and karahi are in active preparation, as
                  fresh food cannot be returned to raw stock.
                </span>
              </li>
              <li>
                <span className="material-symbols-outlined policy-bullet-icon">schedule</span>
                <span>
                  <strong>Delivery Delay Grace:</strong> If delivery is delayed beyond 60 minutes
                  due to our kitchen or rider delay (excluding natural heavy Karachi rainstorms or
                  road closures), you are entitled to a full voucher or complete refund.
                </span>
              </li>
            </ul>

            <div className="policy-callout">
              <strong>Direct Refund Processing</strong>
              <p>
                Any pre-paid payments for cancelled eligible orders will be reversed to your account
                within 24–48 business hours, or issued immediately as a 100% KhaLo Wallet credit
                upon your choice.
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section className="policy-section" id="quality">
            <h2 className="policy-section-heading">
              <span className="policy-section-num">05</span>
              <span>Tamper-Proof Seal &amp; Quality Guarantee</span>
            </h2>
            <p className="policy-p">
              Every hot meal dispatched from KhaLo kitchens is packaged in thermal-grade food
              containers sealed with our signature{' '}
              <strong>KhaLo Tamper-Proof Security Tape</strong>.
            </p>
            <ul className="policy-list">
              <li>
                <span className="material-symbols-outlined policy-bullet-icon">verified</span>
                <span>
                  <strong>Inspect Before You Pay:</strong> Check that the safety seal is unbroken.
                  If the tape is torn or damaged, do not accept the package and notify us
                  immediately via live chat.
                </span>
              </li>
              <li>
                <span className="material-symbols-outlined policy-bullet-icon">verified</span>
                <span>
                  <strong>100% Halal Assurance:</strong> All ingredients, meats, and oils are
                  certified 100% Halal by accredited Pakistani culinary councils.
                </span>
              </li>
              <li>
                <span className="material-symbols-outlined policy-bullet-icon">verified</span>
                <span>
                  <strong>Temperature Assurance:</strong> Thermal delivery bags ensure food reaches
                  you piping hot (above 65°C) anywhere from Clifton to Gulshan-e-Iqbal.
                </span>
              </li>
            </ul>
          </section>

          {/* Section 6 */}
          <section className="policy-section" id="rider-safety">
            <h2 className="policy-section-heading">
              <span className="policy-section-num">06</span>
              <span>Rider Conduct, Respect &amp; Zero Tolerance Policy</span>
            </h2>
            <p className="policy-p">
              Our delivery riders are the backbone of KhaLo. They brave Karachi traffic, weather, and
              peak hours to bring you fresh food.
            </p>
            <ul className="policy-list">
              <li>
                <span className="material-symbols-outlined policy-bullet-icon">moped</span>
                <span>
                  <strong>Safe Handover:</strong> For apartment buildings and gated societies (e.g.,
                  DHA Phase 8, Askari), riders may meet you at the designated security lobby or
                  building reception in compliance with building security regulations.
                </span>
              </li>
              <li>
                <span className="material-symbols-outlined policy-bullet-icon">shield</span>
                <span>
                  <strong>Mutual Respect:</strong> KhaLo maintains strict zero-tolerance towards
                  verbal abuse, harassment, or intimidation of delivery partners. Any such
                  occurrence will terminate services immediately.
                </span>
              </li>
              <li>
                <span className="material-symbols-outlined policy-bullet-icon">cloud</span>
                <span>
                  <strong>Severe Weather Contingency:</strong> During urban monsoon downpours or
                  road inundation, delivery times will be reasonably extended to prioritize rider
                  safety.
                </span>
              </li>
            </ul>
          </section>

          {/* Section 7 */}
          <section className="policy-section" id="disputes">
            <h2 className="policy-section-heading">
              <span className="policy-section-num">07</span>
              <span>Dispute Resolution &amp; Governing Law</span>
            </h2>
            <p className="policy-p">
              These Terms of Service are governed by and construed in accordance with the laws of
              the Islamic Republic of Pakistan and the Sindh Consumer Protection Act.
            </p>
            <p className="policy-p">
              Any disputes arising from delivery or food quality will first be resolved via amicable
              discussion through our dedicated Karachi customer support manager within 48 hours.
            </p>

            <div className="policy-callout">
              <strong>Need assistance with an active order?</strong>
              <p>
                Our Karachi-based resolution team is available daily from 11:00 AM to 2:00 AM.
                Click{' '}
                <Link
                  to="/home?openChat=1"
                  style={{
                    color: 'var(--primary)',
                    fontWeight: 700,
                    textDecoration: 'underline',
                  }}
                >
                  Live Support Chat
                </Link>{' '}
                for instant chatbot assistance or direct WhatsApp resolution.
              </p>
            </div>
          </section>

          {/* Policy Card Actions Footer */}
          <div className="policy-card-footer">
            <div>
              <strong style={{ color: 'var(--text-title)', display: 'block', fontSize: '0.95rem' }}>
                Questions regarding these Terms?
              </strong>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Reach out to legal@khalo.pk or chat with our live support team.
              </span>
            </div>
            <div className="policy-card-footer-btns">
              <Link to="/privacy-policy" className="action-btn-secondary">
                <span className="material-symbols-outlined" style={{ fontSize: '1.1rem' }}>
                  shield
                </span>
                <span>Privacy Policy</span>
              </Link>
              <Link to="/home?openChat=1" className="action-btn-primary">
                <span className="material-symbols-outlined" style={{ fontSize: '1.1rem' }}>
                  support_agent
                </span>
                <span>Get Support</span>
              </Link>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
