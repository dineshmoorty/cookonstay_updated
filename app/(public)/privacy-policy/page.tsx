import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { BUSINESS } from "@/data/business";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for CookOnStay takeaway orders and website services in Madurai.",
  alternates: { canonical: "/privacy-policy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageBanner
        eyebrow="Legal & Compliance"
        title="Privacy Policy"
        description="How CookOnStay collects, uses, and protects your takeaway order information."
      />
      <section className="section-block">
        <div className="container">
          <article className="panel policy-article">
            <p className="policy-meta">
              Operated by <strong>{BUSINESS.name}</strong> (Serving Madurai
              since {BUSINESS.sinceYear}) · FSSAI: {BUSINESS.fssai} · MSME:{" "}
              {BUSINESS.msme}
            </p>

            <h2>1. Information We Collect</h2>
            <p>
              When you place a takeaway order on CookOnStay, we collect only the
              information required to prepare and hand over your parcel at our
              Madurai counter:
            </p>
            <ul>
              <li>Your full name (for your takeaway pickup token).</li>
              <li>
                Your mobile / WhatsApp number (for pickup slot coordination and
                order confirmation).
              </li>
              <li>
                Selected food items, pickup time slot (7:30 PM – 10:30 PM),
                optional kitchen packing notes, and chosen payment mode (Online
                Payment or Cash on Takeaway / COT).
              </li>
            </ul>

            <h2>2. Local Bag Storage</h2>
            <p>
              Your takeaway bag items are saved locally in your browser&apos;s{" "}
              <code>localStorage</code> so your selections stay intact while
              browsing between the menu and checkout pages. We do not use
              invasive third-party advertising trackers.
            </p>

            <h2>3. How We Use Your Data</h2>
            <ul>
              <li>To prepare and pack your homemade takeaway order accurately.</li>
              <li>
                To confirm your Online Payment reference or Cash on Takeaway
                (COT) reservation.
              </li>
              <li>
                To respond to customer support requests sent to{" "}
                <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a> or{" "}
                <a href={BUSINESS.whatsappUrl} target="_blank" rel="noreferrer">
                  {BUSINESS.phoneDisplay}
                </a>
                .
              </li>
            </ul>

            <h2>4. Data Sharing &amp; Security</h2>
            <p>
              CookOnStay does not sell, rent, or trade your personal contact
              details to third parties. If you choose to order through our
              external Zomato listing, Zomato&apos;s own privacy policy applies
              on their platform.
            </p>

            <h2>5. Contact Us</h2>
            <p>
              For any privacy questions or data removal requests, email us at{" "}
              <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a> or
              message us on WhatsApp at{" "}
              <a href={BUSINESS.whatsappUrl} target="_blank" rel="noreferrer">
                {BUSINESS.phoneDisplay}
              </a>
              .
            </p>

            <div style={{ marginTop: 24, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/terms-and-conditions" className="btn btn-secondary btn-sm">
                Terms &amp; Conditions
              </Link>
              <Link href="/refund-policy" className="btn btn-secondary btn-sm">
                Refund Policy
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
