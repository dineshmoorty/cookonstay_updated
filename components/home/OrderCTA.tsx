import Link from "next/link";
import Reveal from "@/components/common/Reveal";
import { BUSINESS } from "@/data/business";

export default function OrderCTA() {
  return (
    <section className="section-block" aria-labelledby="order-cta-title">
      <div className="container">
        <Reveal className="cta-banner">
          <div>
            <p className="eyebrow">Open {BUSINESS.hoursLabel} · Takeaway Only</p>
            <h2 id="order-cta-title">Ready to pack your homemade favourites?</h2>
            <p>
              Order fresh takeaway during our{" "}
              <strong>Mon–Sat, {BUSINESS.hours}</strong> evening window (Sunday
              closed). Choose <strong>Online Payment</strong> or{" "}
              <strong>Cash on Takeaway (COT)</strong> at our Periyar, Madurai
              counter—or order via our official Zomato page.
            </p>
          </div>
          <div className="cta-actions">
            <Link className="btn btn-cream" href="/order">
              Start Takeaway Order <span aria-hidden="true">→</span>
            </Link>
            <a
              className="btn"
              href={BUSINESS.zomatoUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                borderColor: "rgba(255,248,236,0.38)",
                color: "#fff8ec",
              }}
            >
              Order on Zomato ↗
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
