"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useCart } from "@/components/cart/CartContext";
import { BUSINESS } from "@/data/business";
import { useShopOpenStatus } from "@/lib/shopHours";

export default function CartDrawer() {
  const pathname = usePathname();
  const {
    items,
    totalItems,
    subtotal,
    isDrawerOpen,
    toastMessage,
    hydrated,
    openDrawer,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const shopStatus = useShopOpenStatus(hydrated);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  const showFloatingBar =
    hydrated && totalItems > 0 && !isDrawerOpen && pathname !== "/order";

  return (
    <>
      {toastMessage ? (
        <div
          className="toast-banner"
          style={showFloatingBar ? { bottom: 88 } : undefined}
          role="status"
          aria-live="polite"
        >
          <span aria-hidden="true">✓</span>
          <span>{toastMessage}</span>
        </div>
      ) : null}

      {showFloatingBar ? (
        <div
          className="floating-bag-bar"
          role="region"
          aria-label="Takeaway bag shortcut"
        >
          <div className="floating-bag-meta">
            <strong>
              {totalItems} {totalItems === 1 ? "item" : "items"} · ₹{subtotal}
            </strong>
            <span>{BUSINESS.hoursLabel} · Online Pay / COT</span>
          </div>
          <div className="floating-bag-actions">
            <button
              type="button"
              className="floating-bag-ghost"
              onClick={openDrawer}
            >
              View Bag
            </button>
            {shopStatus.isOpen ? (
              <Link href="/order" className="floating-bag-btn">
                Checkout →
              </Link>
            ) : (
              <button
                type="button"
                className="floating-bag-btn"
                disabled
                title={shopStatus.detailMessage}
              >
                {shopStatus.isSunday ? "Sun Closed" : "Opens 7:30 PM"}
              </button>
            )}
          </div>
        </div>
      ) : null}

      {isDrawerOpen ? (
        <>
          <div
            className="mobile-drawer-backdrop"
            onClick={closeDrawer}
            aria-hidden="true"
          />
          <aside
            className="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Takeaway Bag"
          >
            <div className="cart-drawer-head">
              <div>
                <h2>Takeaway Bag</h2>
                <span style={{ fontSize: 12, color: "var(--ink-muted)" }}>
                  {totalItems} {totalItems === 1 ? "item" : "items"} selected
                </span>
              </div>
              <button
                type="button"
                className="icon-close-btn"
                onClick={closeDrawer}
                aria-label="Close takeaway bag"
              >
                ✕
              </button>
            </div>

            <div className="cart-pickup-banner">
              <span aria-hidden="true">🛍️</span>
              <span>
                {shopStatus.isOpen
                  ? "Open Now · Takeaway Pickup Only (7:30 PM – 10:30 PM)"
                  : `Order & Cart Open ${BUSINESS.hoursLabel}`}
              </span>
            </div>

            <div className="cart-drawer-body">
              {items.length === 0 ? (
                <div className="cart-empty">
                  <div className="cart-empty-icon" aria-hidden="true">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M6 7h12l-1 13H7L6 7Z" />
                      <path d="M9 7a3 3 0 0 1 6 0" />
                    </svg>
                  </div>
                  <h3 style={{ margin: "0 0 6px", fontSize: 19 }}>
                    Your takeaway bag is empty
                  </h3>
                  <p style={{ margin: "0 0 18px", fontSize: 13 }}>
                    Add fresh homemade idly, biryani, batter or spice mixes.
                    Takeaway checkout opens Mon–Sat, 7:30 PM – 10:30 PM.
                  </p>
                  <Link
                    href="/products"
                    className="btn btn-primary btn-sm"
                    onClick={closeDrawer}
                  >
                    Browse Menu
                  </Link>
                </div>
              ) : (
                items.map(({ product, quantity }) => (
                  <div className="cart-item-row" key={product.id}>
                    <div className="cart-item-thumb">
                      <Image
                        src={product.image}
                        alt={product.alt}
                        fill
                        quality={90}
                        sizes="64px"
                      />
                    </div>
                    <div className="cart-item-info">
                      <h3>{product.name}</h3>
                      <p>
                        ₹{product.price} × {quantity} ={" "}
                        <strong>₹{product.price * quantity}</strong>
                      </p>
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        style={{
                          border: 0,
                          background: "transparent",
                          padding: 0,
                          marginTop: 4,
                          fontSize: 11,
                          fontWeight: 600,
                          color: "var(--maroon)",
                          cursor: "pointer",
                        }}
                      >
                        Remove
                      </button>
                    </div>
                    <div className="qty-control">
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        aria-label={`Decrease ${product.name}`}
                      >
                        −
                      </button>
                      <span className="qty-value">{quantity}</span>
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        aria-label={`Increase ${product.name}`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 ? (
              <div className="cart-drawer-foot">
                <div className="cart-payment-pills">
                  <span className="mini-pill">✓ Online Payment (UPI / Card)</span>
                  <span className="mini-pill">✓ Cash on Takeaway (COT)</span>
                </div>
                {!shopStatus.isOpen ? (
                  <p
                    style={{
                      margin: 0,
                      fontSize: 12,
                      fontWeight: 600,
                      color: "var(--maroon)",
                    }}
                  >
                    {shopStatus.detailMessage}
                  </p>
                ) : null}
                <div className="cart-total-row">
                  <span>Takeaway Total</span>
                  <strong>₹{subtotal}</strong>
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={clearCart}
                  >
                    Clear
                  </button>
                  {shopStatus.isOpen ? (
                    <Link
                      href="/order"
                      className="btn btn-primary"
                      style={{ flex: 1 }}
                      onClick={closeDrawer}
                    >
                      Checkout Takeaway →
                    </Link>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-primary"
                      style={{ flex: 1 }}
                      disabled
                    >
                      {shopStatus.isSunday
                        ? "Closed Sunday · Opens Mon 7:30 PM"
                        : "Opens 7:30 PM – 10:30 PM"}
                    </button>
                  )}
                </div>
              </div>
            ) : null}
          </aside>
        </>
      ) : null}
    </>
  );
}
