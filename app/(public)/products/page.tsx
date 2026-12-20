import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import MenuCatalog from "@/components/menu/MenuCatalog";

export const metadata: Metadata = {
  title: "Takeaway Menu",
  description:
    "Explore CookOnStay's Madurai menu: idly, mini uthappam, ven pongal, rice meals, vegetable biryani, fresh batter and homemade spice mixes.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "CookOnStay Takeaway Menu",
    description:
      "Fresh homemade South Indian food and pantry products for takeaway in Madurai.",
    url: "https://www.cookonstay.com/products",
    images: ["/images/madurai-kitchen-banner.webp"],
  },
};

export default function ProductsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Takeaway Menu · Mon–Sat 7:30 PM – 10:30 PM"
        title="Our Homemade Favourites"
        description="Fresh South Indian tiffin, rice meals, stone-ground batter & pantry mixes—open Monday to Saturday, 7:30 PM to 10:30 PM (Sunday closed) for takeaway pickup in Madurai."
      />
      <MenuCatalog />
    </>
  );
}
