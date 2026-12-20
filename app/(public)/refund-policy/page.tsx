import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { BUSINESS } from "@/data/business";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description:
    "Refund and cancellation policy for CookOnStay takeaway orders (Online Payment and Cash on Takeaway).",
  alternates: { canonical: "/refund-policy" },
  robots: { index: true, follow: true },
};

export default function RefundPolicyPage() {
  return (
    <>
      <PageBanner
        eyebrow="Legal & Compliance"
        title="Refund & Cancellation Policy"
        description="Clear, fair cancellation and refund terms for CookOnStay takeaway orders."
      />
      <section className="section-block">
        <div className="container">
          <article className="panel policy-article">
            <p className="policy-meta">
              <strong>{BUSINESS.name}</strong> · FSSAI: {BUSINESS.fssai} ·
              MSME: {BUSINESS.msme}
            </p>

            <h2>1. Order Cancellations</h2>
            <p>
              Because CookOnStay prepares fresh homemade batches specifically
              for evening takeaway ({BUSINESS.hoursLabel}), cancellations are
              accepted before preparation begins for your selected pickup slot.
              To cancel or modify an order, please call or WhatsApp us
              immediately at{" "}
              <a href={BUSINESS.whatsappUrl} target="_blank" rel="noreferrer">
                {BUSINESS.phoneDisplay}
              </a>
              .
            </p>

            <h2>2. Refunds for Online Payments</h2>
            <ul>
              <li>
                <strong>Item Unavailable / Kitchen Cancellation:</strong> If an
                item you paid for online becomes unavailable, we will issue a
                100% refund for the unavailable item(s).
              </li>
              <li>
                <strong>Timely Cancellation:</strong> Orders cancelled before
                cooking/packing starts are eligible for a full refund to your
                original UPI / payment source within 3–5 business days.
              </li>
              <li>
                <strong>Quality Concern:</strong> If there is a missing item or
                verified quality issue at counter pickup, let us know
                immediately at the counter or via{" "}
                <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a> within
                2 hours of pickup with your token number for a replacement or
                refund.
              </li>
            </ul>

            <h2>3. Cash on Takeaway (COT) Orders</h2>
            <p>
              No advance money is collected for COT orders. If you need to
              cancel a COT reservation, please inform us on WhatsApp (
              {BUSINESS.phoneDisplay}) so we can avoid food waste.
            </p>

            <h2>4. Zomato Orders</h2>
            <p>
              For orders placed on{" "}
              <a href={BUSINESS.zomatoUrl} target="_blank" rel="noreferrer">
                Zomato
              </a>
              , cancellations and refunds are handled directly through the Zomato
              app according to Zomato&apos;s refund policy.
            </p>

            <div style={{ marginTop: 24, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/privacy-policy" className="btn btn-secondary btn-sm">
                Privacy Policy
              </Link>
              <Link href="/terms-and-conditions" className="btn btn-secondary btn-sm">
                Terms &amp; Conditions
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
