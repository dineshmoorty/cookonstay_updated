import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { BUSINESS } from "@/data/business";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions for CookOnStay takeaway orders, shop hours, Online Payment, and Cash on Takeaway (COT).",
  alternates: { canonical: "/terms-and-conditions" },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Legal & Compliance"
        title="Terms & Conditions"
        description="Guidelines for ordering fresh homemade takeaway from CookOnStay in Madurai."
      />
      <section className="section-block">
        <div className="container">
          <article className="panel policy-article">
            <p className="policy-meta">
              <strong>{BUSINESS.name}</strong> · Running since{" "}
              {BUSINESS.sinceYear} · {BUSINESS.address} · FSSAI:{" "}
              {BUSINESS.fssai} · MSME: {BUSINESS.msme}
            </p>

            <h2>1. Service Scope &amp; Takeaway Hours</h2>
            <p>
              Orders placed directly on the CookOnStay website are strictly for{" "}
              <strong>Takeaway Pickup Only</strong> at our Madurai counter.
              Direct website delivery is not currently available. Our shop and
              takeaway counter operate Monday to Saturday in the evening from{" "}
              <strong>{BUSINESS.hours}</strong> (closed on Sundays).
            </p>

            <h2>2. Pricing &amp; Availability</h2>
            <p>
              All prices listed on our website are in Indian Rupees (INR). Fresh
              homemade batches are prepared daily; if an item sells out before
              your selected pickup slot, we will inform you promptly via
              phone/WhatsApp ({BUSINESS.phoneDisplay}) to adjust or refund your
              order.
            </p>

            <h2>3. Payment Modes (Online Payment &amp; COT)</h2>
            <ul>
              <li>
                <strong>Online Payment:</strong> Customers may settle their
                takeaway bill via UPI or supported digital payment options and
                share the transaction reference if requested at pickup.
              </li>
              <li>
                <strong>Cash on Takeaway (COT):</strong> Customers may reserve a
                takeaway token and pay the full parcel amount in cash at our
                counter upon collection.
              </li>
            </ul>

            <h2>4. Pickup Responsibility</h2>
            <p>
              Please arrive within your chosen evening slot (7:30 PM – 10:30 PM)
              with your pickup token number so your food stays warm and fresh.
              Unclaimed parcels after closing time (10:30 PM) cannot be held
              overnight for food safety reasons.
            </p>

            <h2>5. Third-Party Platform Orders</h2>
            <p>
              Customers ordering via our Zomato page are governed by
              Zomato&apos;s order, delivery, and support terms for those
              transactions.
            </p>

            <h2>6. Contact &amp; Support</h2>
            <p>
              Questions? Reach us at{" "}
              <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a> or{" "}
              <a href={BUSINESS.whatsappUrl} target="_blank" rel="noreferrer">
                {BUSINESS.phoneDisplay}
              </a>
              .
            </p>

            <div style={{ marginTop: 24, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/privacy-policy" className="btn btn-secondary btn-sm">
                Privacy Policy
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
