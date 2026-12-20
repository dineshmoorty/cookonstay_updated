"use client";

import Image from "next/image";
import { useCart } from "@/components/cart/CartContext";
import type { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
  index?: number;
};

export default function ProductCard({ product, index }: ProductCardProps) {
  const { addItem, updateQuantity, getQuantity, openDrawer } = useCart();
  const qty = getQuantity(product.id);

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Image
          src={product.image}
          alt={product.alt}
          fill
          quality={90}
          sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 24vw"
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

          {qty === 0 ? (
            <button
              type="button"
              className="add-btn"
              onClick={() => addItem(product.id, 1)}
              aria-label={`Add ${product.name} to takeaway bag`}
            >
              <span aria-hidden="true">+</span> Add
            </button>
          ) : (
            <div className="qty-control" aria-label={`${product.name} quantity`}>
              <button
                type="button"
                className="qty-btn"
                onClick={() => updateQuantity(product.id, qty - 1)}
                aria-label={`Decrease ${product.name} quantity`}
              >
                −
              </button>
              <button
                type="button"
                className="qty-value"
                onClick={openDrawer}
                title="View takeaway bag"
              >
                {qty}
              </button>
              <button
                type="button"
                className="qty-btn"
                onClick={() => updateQuantity(product.id, qty + 1)}
                aria-label={`Increase ${product.name} quantity`}
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
