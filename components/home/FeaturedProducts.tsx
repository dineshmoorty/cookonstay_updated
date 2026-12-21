import Link from "next/link";
import ProductCard from "@/components/common/ProductCard";
import Reveal from "@/components/common/Reveal";
import { products } from "@/data/products";

const featuredIds = ["idly", "ven-pongal", "mini-sambar-idly", "batter-1kg"];

export default function FeaturedProducts() {
  const featured = products.filter((p) => featuredIds.includes(p.id));

  return (
    <section
      className="section-block"
      id="products"
      aria-labelledby="products-title"
    >
      <div className="container">
        <div className="section-header-row">
          <div>
            <p className="eyebrow">What We Serve</p>
            <h2 id="products-title" className="section-title">
              Our Fresh Favourites
            </h2>
            <p className="section-subtitle">
              A glimpse of the homemade South Indian dishes, batter &amp; mixes
              prepared at our Madurai kitchen.
            </p>
          </div>

          <Link className="btn btn-secondary btn-sm" href="/products">
            View All {products.length} Items <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="product-grid">
          {featured.map((product, index) => (
            <Reveal key={product.id} delay={index * 60}>
              <ProductCard product={product} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
