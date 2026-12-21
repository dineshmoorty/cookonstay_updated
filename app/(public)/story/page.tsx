import Image from "next/image";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/common/Reveal";
import { BUSINESS } from "@/data/business";

const pillars = [
  {
    title: "Small-Batch Freshness",
    copy: "We prepare food in thoughtful evening batches rather than mass industrial lines, keeping the aroma and softness of home cooking intact.",
  },
  {
    title: "Hygienic & Certified",
    copy: `Licensed under FSSAI (${BUSINESS.fssai}) and registered MSME (${BUSINESS.msme}), serving Madurai reliably since ${BUSINESS.sinceYear}.`,
  },
  {
    title: "Counter Takeaway & Zomato",
    copy: `Visit our Periyar, Madurai counter (${BUSINESS.hoursLabel}) with Online Payment or Cash on Takeaway (COT), or order via Zomato.`,
  },
];

export default function StoryPage() {
  return (
    <>
      <PageBanner
        eyebrow={`Our Story · Since ${BUSINESS.sinceYear}`}
        title="It Feels Like Home"
        description="A little taste of home, rooted in the warmth, hospitality, and timeless flavours of Madurai."
      />

      <section className="section-block">
        <div className="container">
          <div className="story-grid">
            <Reveal>
              <p className="eyebrow">
                Serving Madurai Since {BUSINESS.sinceYear}
              </p>
              <h2 className="section-title">
                Homemade goodness, made with patience &amp; care.
              </h2>
              <p
                style={{
                  color: "var(--ink-muted)",
                  fontSize: 15,
                  lineHeight: 1.8,
                }}
              >
                CookOnStay started in <strong>{BUSINESS.sinceYear}</strong> with
                a simple idea: wherever you stay in Madurai, your everyday meals
                should still carry the comforting taste of a family kitchen.
                From soft steamed idly and ghee-rich ven pongal to stone-ground
                batter and slow-cooked tamarind mix, every recipe stays true to
                traditional homestyle proportions.
              </p>
              <p
                style={{
                  color: "var(--ink-muted)",
                  fontSize: 15,
                  lineHeight: 1.8,
                }}
              >
                Our shop and takeaway counter are open{" "}
                <strong>{BUSINESS.hoursLabel}</strong> at Periyar, Madurai
                (accepting Online Payment and Cash on Takeaway / COT at the
                counter), and our dishes are also available on Zomato.
              </p>
              <p
                style={{
                  color: "var(--ink-muted)",
                  fontSize: 13,
                  marginBottom: 22,
                }}
              >
                <strong>FSSAI Lic. No.:</strong> {BUSINESS.fssai} ·{" "}
                <strong>MSME:</strong> {BUSINESS.msme}
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link href="/products" className="btn btn-primary btn-sm">
                  What We Serve
                </Link>
                <Link href="/order" className="btn btn-secondary btn-sm">
                  Visit &amp; Contact
                </Link>
                <a
                  href={BUSINESS.zomatoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-maroon btn-sm"
                >
                  Order on Zomato ↗
                </a>
              </div>
            </Reveal>

            <Reveal delay={90} className="story-photo-card">
              <Image
                src="/images/madurai-kitchen-banner.webp"
                alt="Traditional cooking scene inspired by Madurai"
                fill
                quality={95}
                sizes="(max-width: 1024px) 94vw, 46vw"
              />
            </Reveal>
          </div>

          <div className="story-pillars">
            {pillars.map((pillar, idx) => (
              <Reveal
                key={pillar.title}
                delay={idx * 70}
                className="bento-card"
              >
                <p className="eyebrow">0{idx + 1}</p>
                <h3
                  style={{
                    margin: "0 0 8px",
                    fontSize: 21,
                    color: "var(--green-dark)",
                  }}
                >
                  {pillar.title}
                </h3>
                <p style={{ margin: 0, fontSize: 14 }}>{pillar.copy}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
