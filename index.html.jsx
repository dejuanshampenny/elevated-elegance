import { useState, useEffect, useRef } from "react";
import "./App.css";

// SVG Logo — woman's face with flowing hair and gold glow
function LogoMark() {
  return (
    <svg
      className="logo-svg"
      viewBox="0 0 120 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="glowGrad" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#f5c97a" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#b8860b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d4a843" />
          <stop offset="50%" stopColor="#c8961e" />
          <stop offset="100%" stopColor="#8b6914" />
        </linearGradient>
        <linearGradient id="skinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f0d5b0" />
          <stop offset="100%" stopColor="#d4a87a" />
        </linearGradient>
        <filter id="softGlow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Glow halo */}
      <ellipse cx="60" cy="58" rx="44" ry="50" fill="url(#glowGrad)" />

      {/* Flowing hair — left side */}
      <path
        d="M18 30 C10 50 5 80 8 115 C12 118 16 110 18 95 C20 75 22 60 28 45 Z"
        fill="url(#hairGrad)"
        opacity="0.9"
      />
      {/* Flowing hair — right side */}
      <path
        d="M102 30 C110 50 115 80 112 115 C108 118 104 110 102 95 C100 75 98 60 92 45 Z"
        fill="url(#hairGrad)"
        opacity="0.9"
      />
      {/* Hair top sweep */}
      <path
        d="M28 42 C35 10 55 5 60 5 C65 5 85 10 92 42 C85 20 70 16 60 16 C50 16 35 20 28 42 Z"
        fill="url(#hairGrad)"
      />
      {/* Hair flowing down — extra strands */}
      <path
        d="M20 70 C14 90 12 110 15 130"
        stroke="#c8961e"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
      <path
        d="M100 70 C106 90 108 110 105 130"
        stroke="#c8961e"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />

      {/* Face */}
      <ellipse cx="60" cy="62" rx="28" ry="34" fill="url(#skinGrad)" />

      {/* Neck */}
      <rect x="53" y="90" width="14" height="16" rx="5" fill="url(#skinGrad)" />

      {/* Eyes */}
      <ellipse cx="48" cy="57" rx="5" ry="3" fill="#2c1a0e" />
      <ellipse cx="72" cy="57" rx="5" ry="3" fill="#2c1a0e" />
      {/* Eye shine */}
      <circle cx="50" cy="56" r="1.2" fill="white" opacity="0.8" />
      <circle cx="74" cy="56" r="1.2" fill="white" opacity="0.8" />
      {/* Lashes */}
      <path d="M43 54 C43 52 45 51 48 52" stroke="#1a0a00" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path d="M77 54 C77 52 75 51 72 52" stroke="#1a0a00" strokeWidth="1.2" fill="none" strokeLinecap="round" />

      {/* Brows */}
      <path d="M42 50 C45 48 51 48 54 50" stroke="#8b6914" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M78 50 C75 48 69 48 66 50" stroke="#8b6914" strokeWidth="1.5" fill="none" strokeLinecap="round" />

      {/* Nose */}
      <path d="M58 62 C57 68 56 71 58 73 C59 74 61 74 62 73 C64 71 63 68 62 62" stroke="#c4956a" strokeWidth="1" fill="none" strokeLinecap="round" />

      {/* Lips */}
      <path d="M51 79 C54 76 58 75 60 75 C62 75 66 76 69 79" stroke="#c07070" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M51 79 C54 82 58 83 60 83 C62 83 66 82 69 79" fill="#d4837a" stroke="#c07070" strokeWidth="0.8" />
      <path d="M55 75 C58 74 62 74 65 75" stroke="#c07070" strokeWidth="1" fill="none" strokeLinecap="round" />

      {/* Gold accent crown decoration */}
      <path
        d="M40 22 L44 14 L48 20 L52 10 L56 18 L60 8 L64 18 L68 10 L72 20 L76 14 L80 22"
        stroke="#d4a843"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
      <circle cx="60" cy="8" r="2.5" fill="#f5c97a" />
    </svg>
  );
}

// Decorative divider
function GoldDivider() {
  return (
    <div className="gold-divider">
      <span className="divider-line" />
      <span className="divider-diamond">◆</span>
      <span className="divider-line" />
    </div>
  );
}

// Services data
const services = [
  {
    icon: "✦",
    title: "Signature Facial",
    desc: "A bespoke skin ritual tailored to your unique skin story. Includes deep cleanse, gold-infused masque, and lymphatic sculpting.",
    price: "From $180",
  },
  {
    icon: "✦",
    title: "Luminous Lash & Brow",
    desc: "Precision shaping and tinting to frame your features. Lash lifts, hybrid extensions, and lamination available.",
    price: "From $95",
  },
  {
    icon: "✦",
    title: "Couture Makeup",
    desc: "Editorial-quality artistry for weddings, events, and portraits. Airbrush finish with long-wear luxury formulas.",
    price: "From $250",
  },
];

// Gallery images (using CSS gradient placeholders that look designed)
const galleryItems = [
  { label: "Bridal Glam", gradient: "linear-gradient(135deg, #1a0a00 0%, #3d1f00 40%, #b8860b 100%)" },
  { label: "Gold Hour", gradient: "linear-gradient(160deg, #0a0a0a 0%, #2a1a0a 50%, #c8961e 100%)" },
  { label: "Rose Ritual", gradient: "linear-gradient(120deg, #1a0010 0%, #3d0020 45%, #c87070 100%)" },
  { label: "Sculpted", gradient: "linear-gradient(145deg, #080808 0%, #1a1a0a 40%, #d4af37 100%)" },
  { label: "Evening Noir", gradient: "linear-gradient(155deg, #050505 0%, #1a0a05 50%, #a07030 100%)" },
  { label: "Luminous", gradient: "linear-gradient(130deg, #0a0505 0%, #2a1510 40%, #e8c080 100%)" },
];

function useIntersect(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function ServiceCard({ icon, title, desc, price, delay }) {
  const [ref, visible] = useIntersect();
  return (
    <div
      ref={ref}
      className={`service-card ${visible ? "in-view" : ""}`}
      style={{ transitionDelay: delay }}
    >
      <div className="service-icon">{icon}</div>
      <h3 className="service-title">{title}</h3>
      <p className="service-desc">{desc}</p>
      <div className="service-price">{price}</div>
    </div>
  );
}

function GalleryItem({ label, gradient, delay }) {
  const [ref, visible] = useIntersect();
  return (
    <div
      ref={ref}
      className={`gallery-item ${visible ? "in-view" : ""}`}
      style={{ transitionDelay: delay }}
    >
      <div className="gallery-bg" style={{ background: gradient }}>
        <div className="gallery-shimmer" />
      </div>
      <div className="gallery-label">{label}</div>
    </div>
  );
}

export default function App() {
  const [formState, setFormState] = useState({ name: "", email: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleChange = (e) => setFormState({ ...formState, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="app">
      {/* NAV */}
      <nav className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
        <div className="nav-inner">
          <div className="nav-brand" onClick={() => scrollTo("hero")}>
            <span className="nav-brand-text">Elevated Elegance</span>
          </div>
          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {["services", "gallery", "booking"].map((id) => (
              <button key={id} className="nav-link" onClick={() => scrollTo(id)}>
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </button>
            ))}
            <button className="nav-cta" onClick={() => scrollTo("booking")}>Book Now</button>
          </div>
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section id="hero" className="hero">
        <div className="hero-bg">
          <div className="hero-glow hero-glow-1" />
          <div className="hero-glow hero-glow-2" />
          <div className="hero-noise" />
        </div>
        <div className="hero-content">
          <div className="hero-logo-wrap">
            <LogoMark />
            <div className="hero-logo-ring" />
          </div>
          <p className="hero-eyebrow">Est. 2019 · New York City</p>
          <h1 className="hero-headline">
            <span className="hero-headline-line">Where Beauty</span>
            <span className="hero-headline-line hero-headline-gold">Becomes Art</span>
          </h1>
          <p className="hero-sub">
            Bespoke beauty experiences crafted for the woman who refuses to compromise.
            Every ritual, an expression of your most luminous self.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => scrollTo("booking")}>
              Book an Appointment
            </button>
            <button className="btn-ghost" onClick={() => scrollTo("services")}>
              Our Services
            </button>
          </div>
        </div>
        <div className="hero-scroll-hint">
          <span className="scroll-line" />
          <span className="scroll-text">Scroll</span>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="services-section">
        <div className="section-header">
          <p className="section-eyebrow">What We Offer</p>
          <h2 className="section-title">Our Signature Services</h2>
          <GoldDivider />
          <p className="section-sub">
            Each appointment is a curated ritual — never rushed, always refined.
          </p>
        </div>
        <div className="services-grid">
          {services.map((s, i) => (
            <ServiceCard key={s.title} {...s} delay={`${i * 0.12}s`} />
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="gallery-section">
        <div className="section-header">
          <p className="section-eyebrow">Portfolio</p>
          <h2 className="section-title">A Glimpse of the Art</h2>
          <GoldDivider />
        </div>
        <div className="gallery-grid">
          {galleryItems.map((item, i) => (
            <GalleryItem key={item.label} {...item} delay={`${i * 0.08}s`} />
          ))}
        </div>
        <p className="gallery-cta-text">
          Follow the journey on{" "}
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="gold-link">
            @elevatedelegance
          </a>
        </p>
      </section>

      {/* BOOKING / CONTACT */}
      <section id="booking" className="booking-section">
        <div className="booking-inner">
          <div className="booking-left">
            <p className="section-eyebrow">Ready to Begin</p>
            <h2 className="section-title booking-title">Book Your Experience</h2>
            <GoldDivider />
            <p className="booking-desc">
              Your transformation starts with a single step. Reserve your private session
              and let us craft something extraordinary — just for you.
            </p>
            <div className="contact-details">
              <div className="contact-item">
                <span className="contact-icon">✉</span>
                <span>hello@elevatedelegance.com</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">◎</span>
                <span>142 Fifth Avenue, Suite 8, New York, NY 10011</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">◷</span>
                <span>Tue–Sat · 9am – 7pm</span>
              </div>
            </div>
          </div>

          <div className="booking-right">
            {submitted ? (
              <div className="form-success">
                <div className="success-icon">✦</div>
                <h3>Request Received</h3>
                <p>We'll be in touch within 24 hours to confirm your appointment. We can't wait to meet you.</p>
              </div>
            ) : (
              <form className="booking-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    value={formState.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Service of Interest</label>
                  <select name="service" value={formState.service} onChange={handleChange} required>
                    <option value="">Select a service</option>
                    <option>Signature Facial</option>
                    <option>Luminous Lash & Brow</option>
                    <option>Couture Makeup</option>
                    <option>Other / Consultation</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Message (Optional)</label>
                  <textarea
                    name="message"
                    placeholder="Tell us about your vision..."
                    rows={4}
                    value={formState.message}
                    onChange={handleChange}
                  />
                </div>
                <button type="submit" className="btn-primary btn-full">
                  Request Appointment
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-logo-wrap">
            <div className="footer-logo-small">
              <LogoMark />
            </div>
            <div>
              <div className="footer-brand">Elevated Elegance</div>
              <div className="footer-tagline">Luxury Beauty Atelier</div>
            </div>
          </div>
          <div className="footer-links-group">
            <div className="footer-col">
              <div className="footer-col-title">Services</div>
              <div className="footer-col-links">
                <a href="#services">Signature Facial</a>
                <a href="#services">Lash & Brow</a>
                <a href="#services">Couture Makeup</a>
              </div>
            </div>
            <div className="footer-col">
              <div className="footer-col-title">Connect</div>
              <div className="footer-col-links">
                <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
                <a href="mailto:hello@elevatedelegance.com">Email Us</a>
                <a href="#booking" onClick={(e) => { e.preventDefault(); scrollTo("booking"); }}>Book Now</a>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <GoldDivider />
          <div className="footer-bottom-row">
            <span>© {new Date().getFullYear()} Elevated Elegance. All rights reserved.</span>
            <div className="footer-socials">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-btn" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href="mailto:hello@elevatedelegance.com" className="social-btn" aria-label="Email">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="M2 8l10 6 10-6" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
