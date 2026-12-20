import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/common/Reveal";
import { BUSINESS } from "@/data/business";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Discover the CookOnStay story: small-batch homemade South Indian food, traditional Madurai flavours and takeaway-only service since 2022.",
  alternates: { canonical: "/story" },
  openGraph: {
    title: "The CookOnStay Story",
    description:
      "A little taste of home, rooted in the warmth and flavours of Madurai.",
    url: "https://www.cookonstay.com/story",
    images: ["/images/madurai-kitchen-banner.webp"],
  },
};

const pillars = [
  {
    title: "Small-Batch Freshness",
    copy: "We prepare food in thoughtful daily batches rather than mass industrial lines, keeping the aroma and softness of home cooking intact.",
  },
  {
    title: "Takeaway-First Craft",
    copy: "Because we focus exclusively on takeaway pickup (no delivery right now), your food goes straight from our kitchen to your hands in sturdy, hygienic packs.",
  },
  {
    title: "Simple & Transparent Payment",
    copy: "Pre-pay smoothly online via UPI/Card or choose Cash on Takeaway (COT) when you walk up to our Madurai counter.",
  },
];

export default function StoryPage() {
  return (
    <>
      <PageBanner
        eyebrow="Our Story · Mon–Sat 7:30 PM – 10:30 PM"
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
              <p style={{ color: "var(--ink-muted)", fontSize: 15, lineHeight: 1.8 }}>
                CookOnStay started in <strong>{BUSINESS.sinceYear}</strong> with
                a simple idea: wherever you stay in Madurai, your everyday meals
                should still carry the comforting taste of a family kitchen.
                From soft steamed idly and ghee-rich ven pongal to stone-ground
                batter and slow-cooked tamarind mix, every recipe stays true to
                traditional homestyle proportions.
              </p>
              <p style={{ color: "var(--ink-muted)", fontSize: 15, lineHeight: 1.8 }}>
                To protect quality and keep prices honest, our shop and
                takeaway counter open{" "}
                <strong>Monday to Saturday, {BUSINESS.hours}</strong> (Sunday
                closed, takeaway pickup only). Order online during opening
                hours, choose Online Payment or Cash on Takeaway (COT), and
                collect your parcel warm at our Periyar, Madurai counter.
              </p>
              <p style={{ color: "var(--ink-muted)", fontSize: 13, marginBottom: 22 }}>
                <strong>FSSAI Lic. No.:</strong> {BUSINESS.fssai} ·{" "}
                <strong>MSME:</strong> {BUSINESS.msme}
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link href="/products" className="btn btn-primary btn-sm">
                  Explore Menu
                </Link>
                <Link href="/order" className="btn btn-secondary btn-sm">
                  Order Takeaway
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
              <Reveal key={pillar.title} delay={idx * 70} className="bento-card">
                <p className="eyebrow">0{idx + 1}</p>
                <h3 style={{ margin: "0 0 8px", fontSize: 21, color: "var(--green-dark)" }}>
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
