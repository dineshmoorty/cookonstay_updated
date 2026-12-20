import type { Metadata } from "next";
import { Suspense } from "react";
import PageBanner from "@/components/PageBanner";
import TakeawayCheckout from "@/components/order/TakeawayCheckout";

export const metadata: Metadata = {
  title: "Place a Takeaway Order",
  description:
    "Place a CookOnStay takeaway order in Madurai. Choose Online Payment or Cash on Takeaway and collect between 7:30 PM and 10:30 PM.",
  alternates: { canonical: "/order" },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: "CookOnStay Takeaway Order",
    description:
      "Choose your favourites and reserve a pickup slot in Madurai.",
    url: "https://www.cookonstay.com/order",
  },
};

export default function OrderPage() {
  return (
    <>
      <PageBanner
        eyebrow="Takeaway Pickup · Mon–Sat 7:30 PM – 10:30 PM"
        title="Place Your Takeaway Order"
        description="Shop & takeaway ordering open Monday to Saturday from 7:30 PM to 10:30 PM in Madurai (Sunday closed). Pay Online or Cash on Takeaway (COT)."
      />
      <Suspense
        fallback={
          <section className="section-block">
            <div className="container">
              <div className="panel">Loading takeaway checkout...</div>
            </div>
          </section>
        }
      >
        <TakeawayCheckout />
      </Suspense>
    </>
  );
}
