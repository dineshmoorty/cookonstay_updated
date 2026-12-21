import Link from "next/link";
import Reveal from "@/components/common/Reveal";
import { BUSINESS } from "@/data/business";

export default function BrandIntro() {
  return (
    <section className="section-block" aria-labelledby="brand-intro-title">
      <div className="container">
        <div className="bento-intro">
          <Reveal className="bento-card">
            <p className="eyebrow">
              Welcome to {BUSINESS.name} · Since {BUSINESS.sinceYear}
            </p>
            <h2 id="brand-intro-title">
              A little comfort in <em>every bite.</em>
            </h2>
            <p>
              Running in Periyar, Madurai since{" "}
              <strong>{BUSINESS.sinceYear}</strong>, CookOnStay brings together
              everyday South Indian tiffin favourites, fresh stone-ground
              batter, and homestyle spice blends made with care for anyone
              missing the warmth of home cooking.
            </p>
            <p style={{ marginBottom: 20 }}>
              Our kitchen opens every evening{" "}
              <strong>{BUSINESS.hoursLabel}</strong> for freshly packed
              counter takeaway (no direct home delivery) and is also listed on
              Zomato.
            </p>
            <Link className="btn btn-secondary btn-sm" href="/story">
              Read Our Story <span aria-hidden="true">→</span>
            </Link>
          </Reveal>

          <Reveal className="bento-card bento-card-warm" delay={90}>
            <p className="eyebrow">What We Serve</p>
            <h3
              style={{
                margin: "0 0 8px",
                fontSize: 24,
                color: "var(--green-dark)",
              }}
            >
              Three Pillars of Our Kitchen
            </h3>
            <div className="takeaway-steps-list">
              <div className="takeaway-step">
                <span className="step-num">1</span>
                <div>
                  <strong>Fresh Homemade Food</strong>
                  <span>
                    Soft idly, mini uthappam, ghee ven pongal, variety rice &amp;
                    biryani.
                  </span>
                </div>
              </div>
              <div className="takeaway-step">
                <span className="step-num">2</span>
                <div>
                  <strong>Stone-Ground Batter</strong>
                  <span>
                    500 gm &amp; 1 Kg fresh idly/dosai batter with zero
                    preservatives.
                  </span>
                </div>
              </div>
              <div className="takeaway-step">
                <span className="step-num">3</span>
                <div>
                  <strong>Homemade Food Products</strong>
                  <span>
                    Slow-cooked tamarind mix and aromatic kulambu podi for
                    everyday cooking.
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
