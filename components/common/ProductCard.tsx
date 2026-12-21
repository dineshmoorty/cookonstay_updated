import Image from "next/image";
import type { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
  index?: number;
};

export default function ProductCard({ product, index }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Image
          src={product.image}
          alt={product.alt}
          fill
          quality={90}
          sizes="(max-width: 639px) 46vw, (max-width: 1023px) 46vw, 24vw"
        />
        {product.badge ? (
          <span className="product-badge">{product.badge}</span>
        ) : null}
      </div>

      <div className="product-info">
        <div className="product-meta-row">
          <span className="product-tamil">
            {typeof index === "number" ? `0${index + 1} · ` : ""}
            {product.tamilName}
          </span>
          <span className="veg-dot" title="100% Vegetarian Homemade">
            <span aria-hidden="true" />
          </span>
        </div>

        <h3>{product.name}</h3>
        <p className="product-desc">{product.description}</p>
        <p className="product-prep-note">{product.prepNote}</p>

        <div className="product-card-footer">
          <div className="product-price-wrap">
            <strong className="product-price">₹{product.price}</strong>
            <span className="product-unit">{product.unit}</span>
          </div>
          <span className="showcase-tag">Freshly Made</span>
        </div>
      </div>
    </article>
  );
}
