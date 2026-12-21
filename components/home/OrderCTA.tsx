import Link from "next/link";
import Reveal from "@/components/common/Reveal";
import { BUSINESS } from "@/data/business";

export default function OrderCTA() {
  return (
    <section className="section-block" aria-labelledby="order-cta-title">
      <div className="container">
        <Reveal className="cta-banner">
          <div>
            <p className="eyebrow">
              {BUSINESS.hoursLabel} · {BUSINESS.address}
            </p>
            <h2 id="order-cta-title">
              Visit our Madurai kitchen or connect with us.
            </h2>
            <p>
              Drop by our Periyar, Madurai takeaway counter between{" "}
              <strong>{BUSINESS.hours}</strong> (Mon–Sat, Online Pay &amp; Cash
              on Takeaway accepted), message us on WhatsApp, or order through our
              Zomato page.
            </p>
          </div>
          <div className="cta-actions">
            <Link className="btn btn-cream" href="/order">
              Visit &amp; Contact <span aria-hidden="true">→</span>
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
