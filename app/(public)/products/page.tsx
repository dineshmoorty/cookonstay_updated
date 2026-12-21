import PageBanner from "@/components/PageBanner";
import MenuCatalog from "@/components/menu/MenuCatalog";

export default function ProductsPage() {
  return (
    <>
      <PageBanner
        eyebrow="What We Serve · Madurai"
        title="Our Homemade Favourites"
        description="Explore our freshly prepared South Indian tiffin, rice meals, stone-ground batter, and homemade spice mixes served in Periyar, Madurai (Mon–Sat, 7:30 PM – 10:30 PM)."
      />
      <MenuCatalog />
    </>
  );
}
