import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import BrandIntro from "@/components/home/BrandIntro";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import WhyCookOnStay from "@/components/home/WhyCookOnStay";
import OrderCTA from "@/components/home/OrderCTA";

export const metadata: Metadata = {
  title: "Homemade South Indian Takeaway in Madurai",
  description:
    "Order fresh homemade idly, dosai, pongal, biryani, batter and spice mixes from CookOnStay in Periyar, Madurai. Open Mon-Sat, 7:30 PM-10:30 PM.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "CookOnStay | Homemade South Indian Takeaway in Madurai",
    description:
      "Fresh South Indian meals and pantry favourites for takeaway in Madurai.",
    url: "https://www.cookonstay.com/",
    images: ["/images/madurai-kitchen-banner.webp"],
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandIntro />
      <FeaturedProducts />
      <WhyCookOnStay />
      <OrderCTA />
    </>
  );
}
