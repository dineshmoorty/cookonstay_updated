"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import ProductCard from "@/components/common/ProductCard";
import {
  PRODUCT_CATEGORIES,
  products,
  type ProductCategory,
} from "@/data/products";

type FilterValue = "All" | ProductCategory;

export default function MenuCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<FilterValue>("All");
  const [query, setQuery] = useState("");
  const { totalItems, subtotal, hydrated, openDrawer } = useCart();

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.tamilName.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, query]);

  const activeCategories = useMemo(() => {
    if (selectedCategory !== "All") return [selectedCategory];
    return PRODUCT_CATEGORIES;
  }, [selectedCategory]);

  return (
    <section className="section-block">
      <div className="container">
        <div className="menu-toolbar">
          <div className="filter-pills" role="tablist" aria-label="Menu categories">
            {(["All", ...PRODUCT_CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                className={`filter-pill ${
                  selectedCategory === cat ? "active" : ""
                }`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat === "All" ? `All Items (${products.length})` : cat}
              </button>
            ))}
          </div>

          <div className="search-box">
            <svg
              className="search-icon"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="search"
              className="search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search idly, pongal, batter..."
              aria-label="Search menu items"
            />
          </div>
        </div>

        {hydrated && totalItems > 0 ? (
          <div
            className="checkout-notice"
            style={{
              background: "var(--green-soft)",
              borderColor: "rgba(27, 94, 32, 0.22)",
              color: "var(--green-dark)",
            }}
          >
            <div>
              <strong>
                {totalItems} {totalItems === 1 ? "item" : "items"} in your
                Takeaway Bag · ₹{subtotal}
              </strong>
              <span>
                Shop &amp; takeaway open Mon–Sat, 7:30 PM – 10:30 PM (Sunday
                closed) · Pay Online or Cash on Takeaway (COT)
              </span>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={openDrawer}
              >
                View Bag
              </button>
              <Link href="/order" className="btn btn-primary btn-sm">
                Checkout Takeaway →
              </Link>
            </div>
          </div>
        ) : null}

        {filteredProducts.length === 0 ? (
          <div className="panel" style={{ textAlign: "center", padding: 40 }}>
            <h2 style={{ marginBottom: 8 }}>No matching dishes found</h2>
            <p className="panel-lead" style={{ marginBottom: 16 }}>
              Try clearing your search or switching back to all categories.
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setQuery("");
                setSelectedCategory("All");
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          activeCategories.map((category) => {
            const categoryItems = filteredProducts.filter(
              (p) => p.category === category
            );
            if (categoryItems.length === 0) return null;

            return (
              <section
                className="category-block"
                key={category}
                aria-labelledby={`cat-${category.replaceAll(" ", "-")}`}
              >
                <div className="category-heading">
                  <h2 id={`cat-${category.replaceAll(" ", "-")}`}>
                    {category}
                  </h2>
                  <span className="category-count">
                    {categoryItems.length}{" "}
                    {categoryItems.length === 1 ? "item" : "items"}
                  </span>
                </div>
                <div className="product-grid">
                  {categoryItems.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </section>
            );
          })
        )}
      </div>
    </section>
  );
}
