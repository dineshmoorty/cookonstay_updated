import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/common/Reveal";

export default function HeroSection() {
  return (
    <section className="hero-banner-wrap" id="home" aria-labelledby="hero-title">
      <div className="hero-banner">
        <Image
          className="hero-banner-bg"
          src="/images/madurai-kitchen-banner.webp"
          alt="Traditional South Indian home cooking beside a Madurai temple street"
          fill
          preload
          fetchPriority="high"
          quality={95}
          sizes="100vw"
        />
        <div className="hero-banner-scrim" aria-hidden="true" />

        <div className="container hero-banner-inner">
          <Reveal className="hero-overlay-content">
            <span className="hero-status-pill">
              <span className="topbar-dot" aria-hidden="true" />
              Open Mon–Sat · 7:30 PM – 10:30 PM · Takeaway Only
            </span>

            <p className="eyebrow">A Little Taste of Home</p>
            <h1 id="hero-title" className="hero-title">
              Homemade Goodness,
              <br />
              <em>Made with Love.</em>
            </h1>

            <p className="hero-lead">
              Fresh South Indian meals, stone-ground batter &amp; homestyle
              mixes prepared in Madurai. Shop &amp; takeaway open{" "}
              <strong>Mon–Sat, 7:30 PM – 10:30 PM</strong> (Sunday closed) with
              Online Payment or Cash on Takeaway (COT).
            </p>

            <div className="hero-cta-row">
              <Link className="btn btn-primary" href="/order">
                Order Takeaway Now <span aria-hidden="true">→</span>
              </Link>
              <Link className="btn btn-secondary" href="/products">
                Explore Full Menu
              </Link>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="takeaway-strip">
        <div className="container">
          <div className="takeaway-strip-box">
            <div className="strip-item">
              <div className="strip-icon" aria-hidden="true">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                >
                  <path d="M6 7h12l-1 13H7L6 7Z" />
                  <path d="M9 7a3 3 0 0 1 6 0" />
                </svg>
              </div>
              <div>
                <strong>Shop &amp; Takeaway Hours</strong>
                <span>Open Mon–Sat · 7:30 PM – 10:30 PM (Sunday closed).</span>
              </div>
            </div>

            <div className="strip-item">
              <div className="strip-icon" aria-hidden="true">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                >
                  <rect x="2" y="5" width="20" height="14" rx="3" />
                  <path d="M2 10h20" />
                </svg>
              </div>
              <div>
                <strong>Online Payment</strong>
                <span>Instant UPI &amp; digital checkout before pickup.</span>
              </div>
            </div>

            <div className="strip-item">
              <div className="strip-icon" aria-hidden="true">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9 8h6M9 12h6M11 8c2 0 3 1 3 2.5S13 13 11 13l3 4" />
                </svg>
              </div>
              <div>
                <strong>Cash on Takeaway (COT)</strong>
                <span>Reserve now and pay in cash when you collect.</span>
              </div>
            </div>

            <div className="strip-item">
              <div className="strip-icon" aria-hidden="true">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                >
                  <path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" />
                  <circle cx="12" cy="9" r="2.2" />
                </svg>
              </div>
              <div>
                <strong>Madurai – 625001</strong>
                <span>Clean, hygienic home kitchen near the heart of town.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
