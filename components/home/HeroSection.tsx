import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/common/Reveal";
import { BUSINESS } from "@/data/business";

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
              Serving Madurai Since {BUSINESS.sinceYear} · {BUSINESS.openDays}{" "}
              {BUSINESS.hours}
            </span>

            <p className="eyebrow">A Little Taste of Home</p>
            <h1 id="hero-title" className="hero-title">
              Homemade Goodness,
              <br />
              <em>Made with Love.</em>
            </h1>

            <p className="hero-lead">
              Fresh South Indian tiffin, rice meals, stone-ground batter &amp;
              homestyle spice mixes prepared in{" "}
              <strong>Periyar, Madurai</strong>. Counter takeaway (Online Pay
              &amp; COT) and available on Zomato.
            </p>

            <div className="hero-cta-row">
              <Link className="btn btn-primary" href="/products">
                Explore What We Serve <span aria-hidden="true">→</span>
              </Link>
              <Link className="btn btn-secondary" href="/order">
                Visit &amp; Contact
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
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
              </div>
              <div>
                <strong>Shop &amp; Takeaway Hours</strong>
                <span>{BUSINESS.hoursLabel}.</span>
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
                  <path d="M6 7h12l-1 13H7L6 7Z" />
                  <path d="M9 7a3 3 0 0 1 6 0" />
                </svg>
              </div>
              <div>
                <strong>Takeaway Counter</strong>
                <span>Online Payment &amp; Cash on Takeaway (COT) accepted.</span>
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
                  <path d="M12 21s-7-4.4-9-9.2C1.2 7.8 4.4 4 8.2 4c2 0 3.2 1 3.8 2 .6-1 1.8-2 3.8-2C19.6 4 22.8 7.8 21 11.8 19 16.6 12 21 12 21Z" />
                </svg>
              </div>
              <div>
                <strong>Homemade &amp; Certified</strong>
                <span>FSSAI ({BUSINESS.fssai}) · Fresh small batches.</span>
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
                <strong>Periyar, Madurai</strong>
                <span>Serving homestyle taste since {BUSINESS.sinceYear}.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
