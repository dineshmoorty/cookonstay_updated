import Link from "next/link";
import Reveal from "@/components/common/Reveal";

export default function BrandIntro() {
  return (
    <section className="section-block" aria-labelledby="brand-intro-title">
      <div className="container">
        <div className="bento-intro">
          <Reveal className="bento-card">
            <p className="eyebrow">Welcome to CookOnStay · Since 2022</p>
            <h2 id="brand-intro-title">
              A little comfort in <em>every bite.</em>
            </h2>
            <p>
              Running in Madurai since <strong>2022</strong>, CookOnStay brings
              together everyday tiffin favourites, fresh stone-ground batter,
              and homestyle spice blends made with care for anyone missing the
              warmth of home cooking.
            </p>
            <p style={{ marginBottom: 20 }}>
              We currently operate exclusively as a{" "}
              <strong>takeaway kitchen (no delivery yet)</strong> so every parcel
              is handed over warm, fresh, and neatly packed right from our
              counter.
            </p>
            <Link className="btn btn-secondary btn-sm" href="/story">
              Read Our Story <span aria-hidden="true">→</span>
            </Link>
          </Reveal>

          <Reveal className="bento-card bento-card-warm" delay={90}>
            <p className="eyebrow">Takeaway Concept</p>
            <h3 style={{ margin: "0 0 8px", fontSize: 24, color: "var(--green-dark)" }}>
              3 Steps to Your Parcel
            </h3>
            <div className="takeaway-steps-list">
              <div className="takeaway-step">
                <span className="step-num">1</span>
                <div>
                  <strong>Pick Your Favourites</strong>
                  <span>Add fresh meals, batter or spice packs to your bag.</span>
                </div>
              </div>
              <div className="takeaway-step">
                <span className="step-num">2</span>
                <div>
                  <strong>Pay Online or Choose COT</strong>
                  <span>
                    Complete UPI/Online Payment now or select Cash on Takeaway
                    (COT).
                  </span>
                </div>
              </div>
              <div className="takeaway-step">
                <span className="step-num">3</span>
                <div>
                  <strong>Collect at Madurai Counter</strong>
                  <span>
                    Pick up during your selected slot with your order token.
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
