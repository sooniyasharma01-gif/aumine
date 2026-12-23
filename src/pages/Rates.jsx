import { useEffect, useRef, useState } from "react";
import "./Rates.css";
import useScrollReveal from "../hooks/useScrollReveal";
import g8Img from "../assets/GalleryImg/g8.jpeg";

const rates = [
  { duration: "30 minutes — GFE (1 shot included)", price: "AUD $200", tag: "★ Satisfy GF Experience" },
  { duration: "1 Hour — GFE (2 shots included)", price: "AUD $350", tag: "★ Satisfy GF Experience" },
  { duration: "2 Hour", price: "AUD $600", tag: "★ Satisfy GF Experience" },
  { duration: "4 Hour", price: "AUD $800", tag: "★ Satisfy GF Experience" },
  { duration: "Natural Anal", price: "AUD $100 extra" },
  { duration: "Overnight — 10 Hours", price: "AUD $1,200" },
  { duration: "Video Call — 1 Time Satisfy", price: "AUD $130" },
];

const testimonials = [
  { text: "Truly unforgettable. Worth every penny.", by: "J.M., Sydney" },
  { text: "The most natural, effortless evening I've had in years.", by: "S.P., Melbourne" },
  { text: "Elegant, warm, and completely genuine.", by: "R.A., Brisbane" },
  { text: "Exceeded every expectation. Absolutely wonderful.", by: "D.K., Dubai" },
  { text: "Impeccable discretion and stunning presence.", by: "M.R., Perth" },
  { text: "Time just disappeared. Highly recommend.", by: "T.H., Adelaide" },
];

function TestimonialTicker() {
  const items = [...testimonials, ...testimonials];
  return (
    <div className="rates-ticker">
      <div className="rates-ticker-track">
        {items.map((t, i) => (
          <span key={i} className="rates-ticker-item">
            <em>"{t.text}"</em> — {t.by}
            <span className="rates-ticker-dot">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Rates() {
  const hero = useScrollReveal();
  const deposit = useScrollReveal();
  const ratesList = useScrollReveal();
  const included = useScrollReveal();
  const notes = useScrollReveal();
  const couples = useScrollReveal();
  const [stickyVisible, setStickyVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setStickyVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);


  return (
    <div className="rates-page">

      {/* STICKY BOOK BAR (mobile) */}
      <div className={`sticky-book-bar ${stickyVisible ? "visible" : ""}`}>
        <span className="sticky-book-bar-text">From <strong>AUD $300</strong></span>
        <a href="/date" className="sticky-book-bar-btn">Book Now</a>
      </div>

      {/* PROFILE IMAGE */}
      <div className="rates-profile-img">
        <img src={g8Img} alt="Teena" />
        <div className="rates-profile-overlay">
          <span>auteena.com</span>
        </div>
      </div>

      {/* HERO */}
      <div className="rates-hero reveal" ref={hero}>
        <h2>Rates & Booking</h2>
        <div className="rates-hero-line">
          <span /><em>The Girlfriend Experience</em><span />
        </div>
        <p className="rates-intro">
          As a low volume provider I prioritize longer dates — especially those
          that include cocktails, dinner, or a little adventure on the town.
        </p>
      </div>

      {/* DEPOSIT */}
      <div className="deposit-card reveal" ref={deposit}>
        <p className="deposit-card-title">Booking & Deposit</p>
        <div className="deposit-row">
          <span className="deposit-icon">💳</span>
          <span>A <strong>AUD $100 deposit</strong> is required at the time of booking — paid to my Indian account. This goes towards your total. The remainder is paid the same way before we meet.</span>
        </div>
        <div className="deposit-row deposit-row--notice">
          <span className="deposit-icon">🇮🇳</span>
          <div className="deposit-notice-body">
            <p className="deposit-notice-title">Indian Account Payments Only</p>
            <p>All payments are accepted exclusively via my <strong>Indian bank account</strong>. This applies to the full rate.</p>
            <ul className="deposit-notice-list">
              <li><strong>Indian account transfer only.</strong> — I don't accept PayID, PayPal, crypto, or Australian bank transfers.</li>
              <li><strong>10% off.</strong> — Pay via my Indian account and get 10% off the total rate.</li>
              <li><strong>Simple and clear.</strong> — Your payment shows on your statement as an international transfer.</li>
            </ul>
            <p className="trust-block-footer">Account details are shared privately once we've confirmed a date. Message me to get started.</p>
          </div>
        </div>
        <div className="deposit-row deposit-row--trust">
          <span className="deposit-icon">🛡️</span>
          <div className="trust-block">
            <p className="trust-block-title">I Understand Your Hesitation</p>
            <p className="trust-block-intro">I know sending money to someone you haven't met feels risky. Here's why my regulars never think twice:</p>
            <ul className="trust-block-list">
              <li><strong>My real identity is tied to my bank.</strong> Australian banks require full ID verification. If I took your money and disappeared, you'd have a traceable record — I'd be putting myself at legal risk. That alone should tell you I have zero reason to scam anyone.</li>
              <li><strong>My reputation is my livelihood.</strong> One bad review ends a career in this industry. I've built mine over years of genuine, verified encounters — I'm not risking that for $100.</li>
              <li><strong>You'll receive a confirmation.</strong> Once your deposit clears, I send you a personal confirmation with the date, time, and location details. You'll know everything is real before our meeting.</li>
              <li><strong>100% refund if I cancel.</strong> If I can't make it for any reason, your deposit is returned in full — immediately, no questions, no runaround.</li>
              <li><strong>It's not extra — it's part of your total.</strong> The $100 simply holds your spot. It's deducted from the final rate. You're not paying more, just paying earlier.</li>
              <li><strong>It protects both of us.</strong> I've had too many no-shows. A small deposit means you're serious, and I can block real time for you without worrying. It's mutual respect.</li>
            </ul>
            <p className="trust-block-footer">Still unsure? Message me first — I'm happy to chat and answer any questions. No pressure.</p>
          </div>
        </div>

        <div className="deposit-row deposit-row--notice">
          <span className="deposit-icon">✅</span>
          <div className="deposit-notice-body">
            <p className="deposit-notice-title">What Happens After You Pay</p>
            <ul className="deposit-notice-list">
              <li><strong>Instant confirmation</strong> — you'll receive a personal message within minutes confirming your date, time, and meeting details.</li>
              <li><strong>My real photo</strong> — I'll send you a live selfie so you know exactly who you're meeting. No surprises.</li>
              <li><strong>Direct contact</strong> — once confirmed, you'll have my personal WhatsApp for any last-minute changes or questions.</li>
              <li><strong>Deposit deducted from total</strong> — you only pay the remaining balance when we meet. It's not extra.</li>
            </ul>
          </div>
        </div>

        <div className="deposit-row">
          <span className="deposit-icon">💬</span>
          <span><em>"I was nervous about the deposit too, but she sent a confirmation straight away and showed up looking even better than her photos. Completely legit."</em> — Recent client, Sydney</span>
        </div>

        <div className="deposit-row">
          <span className="deposit-icon">🏦</span>
          <div className="payid-block">
            <p className="payid-label">Pay via Wise , Remilty , Tap Tap send or any international transfer app</p>
            {/* <div className="bank-details" style={{marginTop: '8px'}}>
              <div className="bank-details-row"><span>Account Name</span><strong>Prabhjot Singh Sidhu</strong></div>
              <div className="bank-details-row"><span>BSB</span><strong>124-899</strong></div>
              <div className="bank-details-row"><span>Account Number</span><strong>670443398</strong></div>
            </div> */}
          </div>
        </div>
        <div className="deposit-row">
          <span className="deposit-icon">⏰</span>
          <span>Cancellations made less than <strong>24 hours</strong> before the scheduled time forfeit the deposit.</span>
        </div>
        <div className="deposit-row">
          <span className="deposit-icon">✦</span>
          <span>In the rare event I must cancel, your deposit will be fully refunded. <em>(20% retained for dates 5 hours or more.)</em></span>
        </div>
      </div>


      {/* RATES */}
      <div className="rates-section-label reveal" ref={ratesList}>
        <h3>Investment</h3>
        <p>Incall · Outcall</p>
      </div>

      <div className="rates-list reveal" ref={ratesList}>
        {rates.map((r) => (
          <div key={r.duration} className={`rate-row${r.preferred ? " preferred" : ""}`}>
            <div className="rate-duration">
              {r.duration}
              {r.tag && <span className="rate-tag">{r.tag}</span>}
            </div>
            <div className={`rate-price${r.small ? " small" : ""}`}>{r.price}</div>
          </div>
        ))}
      </div>

      {/* <TestimonialTicker /> */}




      {/* WHAT'S INCLUDED */}
      <div className="included-section reveal" ref={included}>
        <p className="included-eyebrow">Every booking includes</p>
        <div className="included-grid">
          {[
            { icon: "💬", text: "Genuine conversation & real connection" },
            { icon: "✨", text: "Elegant, well-presented company" },
            { icon: "🔒", text: "Complete discretion & privacy" },
            { icon: "🕰️", text: "Unhurried, fully present time" },
            { icon: "🌹", text: "Warmth, care & personal attention" },
            { icon: "🥂", text: "An experience worth remembering" },
          ].map((item) => (
            <div className="included-item" key={item.text}>
              <span>{item.icon}</span>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* NOTES */}
      <div className="rates-notes reveal" ref={notes}>
        <div className="rates-note">
          🍷 Dates of <strong>3 hours or more</strong> require outside time — drinks, dinner, an event, or an adventure.
        </div>
        <div className="rates-note">
          ✈️ <strong>FMTY</strong> — Fly Me To You. 3 hour minimum with airfare & hotel covered by you.
        </div>
      </div>

      {/* COUPLES */}
      <div className="couples-box reveal" ref={couples}>
        <h4>Are there two of you?</h4>
        <p>For couples, simply add <strong>AUD $400</strong> to any rate above.</p>
      </div>

      {/* SECURITY DEPOSIT */}
      <div className="deposit-card">
        <p className="deposit-card-title">Security Deposit</p>
        <div className="deposit-row deposit-row--notice">
          <span className="deposit-icon">🔐</span>
          <div className="deposit-notice-body">
            <p className="deposit-notice-title">Security Deposit Required</p>
            <p>A <strong>security deposit equal to the service charge</strong> is required before our meeting. This is fully refundable — you'll receive the full amount back in cash after our time together.</p>
            <p>If you'd prefer to pay a lower security deposit, you can transfer to my <strong>Indian account</strong> instead — and I'll return the amount in cash after our date. Just let me know your preference when booking.</p>
          </div>
        </div>
      </div>

    </div>
  );
}
