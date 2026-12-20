"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { BUSINESS } from "@/data/business";
import { products } from "@/data/products";
import { downloadReceiptPdf, type ReceiptOrderData } from "@/lib/receiptPdf";
import { useShopOpenStatus } from "@/lib/shopHours";

type PaymentMethod = "ONLINE" | "COT";

const PICKUP_SLOTS = [
  { id: "slot-1", title: "7:30 PM – 8:15 PM", sub: "Evening opening batch" },
  { id: "slot-2", title: "8:15 PM – 9:00 PM", sub: "Prime dinner pickup" },
  { id: "slot-3", title: "9:00 PM – 9:45 PM", sub: "Fresh evening batch" },
  { id: "slot-4", title: "9:45 PM – 10:30 PM", sub: "Closing takeaway slot" },
] as const;

const UPI_ID = "cookonstay@upi";

export default function TakeawayCheckout() {
  const searchParams = useSearchParams();
  const {
    items,
    subtotal,
    hydrated,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const shopStatus = useShopOpenStatus(hydrated);

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickupSlot, setPickupSlot] = useState<string>(PICKUP_SLOTS[0].title);
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("ONLINE");
  const [upiRef, setUpiRef] = useState("");
  const [upiCopied, setUpiCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ReceiptOrderData | null>(null);

  useEffect(() => {
    if (!hydrated || confirmed) return;
    const requested = searchParams.get("product");
    if (!requested) return;

    const match = products.find(
      (p) =>
        p.name.toLowerCase() === requested.toLowerCase() ||
        p.id.toLowerCase() === requested.toLowerCase()
    );
    if (match && items.length === 0) {
      addItem(match.id, 1);
    }
  }, [hydrated, searchParams, items.length, addItem, confirmed]);

  const upiLink = useMemo(() => {
    const params = new URLSearchParams({
      pa: UPI_ID,
      pn: "CookOnStay Madurai",
      am: String(subtotal),
      cu: "INR",
      tn: "CookOnStay Takeaway Order",
    });
    return `upi://pay?${params.toString()}`;
  }, [subtotal]);

  const quickAddProducts = useMemo(() => {
    const inBag = new Set(items.map((i) => i.product.id));
    return products.filter((p) => !inBag.has(p.id)).slice(0, 6);
  }, [items]);

  async function handleCopyUpi() {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      setUpiCopied(true);
      window.setTimeout(() => setUpiCopied(false), 1800);
    } catch {
      // Ignore clipboard error
    }
  }

  function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!shopStatus.isOpen) {
      setError(shopStatus.detailMessage);
      return;
    }

    if (items.length === 0) {
      setError("Please add at least one item to your takeaway bag first.");
      return;
    }

    const cleanName = customerName.trim();
    const cleanPhone = phone.replace(/\D/g, "");

    if (cleanName.length < 2) {
      setError("Please enter your full name for the pickup token.");
      return;
    }

    if (cleanPhone.length < 10) {
      setError("Please enter a valid 10-digit mobile or WhatsApp number.");
      return;
    }

    const now = new Date();
    const tokenNumber = `COS-${Math.floor(1000 + Math.random() * 9000)}`;
    const snapshot: ReceiptOrderData = {
      token: tokenNumber,
      customerName: cleanName,
      phone: cleanPhone,
      pickupSlot,
      notes: notes.trim(),
      paymentMethod,
      upiRef:
        paymentMethod === "ONLINE"
          ? upiRef.trim() || `ONLINE-${Date.now().toString().slice(-6)}`
          : "",
      total: subtotal,
      createdAt: now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      dateLabel: now.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      items: items.map(({ product, quantity }) => ({
        name: product.name,
        quantity,
        price: product.price,
      })),
    };

    setConfirmed(snapshot);
    clearCart();
  }

  if (confirmed) {
    const paymentLine =
      confirmed.paymentMethod === "ONLINE"
        ? `Online Payment (Ref: ${confirmed.upiRef})`
        : `Cash on Takeaway (COT) - ₹${confirmed.total} at counter`;

    const cleanWhatsAppLines = [
      `*CookOnStay — Takeaway Order*`,
      `Order Number: *${confirmed.token}*`,
      `Customer Name: ${confirmed.customerName}`,
      `Mobile: ${confirmed.phone}`,
      `Pickup Slot: ${confirmed.pickupSlot}`,
      `Payment: ${paymentLine}`,
      ``,
      `*Order Details:*`,
      ...confirmed.items.map(
        (i) => `- ${i.name} x ${i.quantity} = ₹${i.price * i.quantity}`
      ),
      ``,
      `*Total Payable: ₹${confirmed.total}*`,
      ...(confirmed.notes ? [`Note: ${confirmed.notes}`] : []),
      `Pickup: ${BUSINESS.address}`,
    ].join("\n");

    const whatsappHref = `${BUSINESS.whatsappUrl}?text=${encodeURIComponent(
      cleanWhatsAppLines
    )}`;

    return (
      <section className="section-block">
        <div className="container">
          <div className="token-card">
            <span className="token-badge">
              <span aria-hidden="true">✓</span> Takeaway Order Confirmed
            </span>

            <h2
              style={{
                margin: "14px 0 6px",
                fontSize: 30,
                color: "var(--green-dark)",
              }}
            >
              Thank you, {confirmed.customerName}!
            </h2>
            <p className="panel-lead" style={{ marginBottom: 0 }}>
              Show this order receipt at our Periyar, Madurai takeaway counter
              during your evening slot ({confirmed.pickupSlot}).
            </p>

            <div className="token-number-box">
              <div>
                <span
                  style={{
                    display: "block",
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--ink-muted)",
                  }}
                >
                  Order Number / Pickup Token
                </span>
                <span className="token-code">#{confirmed.token}</span>
                <span
                  style={{
                    display: "block",
                    fontSize: 12,
                    color: "var(--ink-muted)",
                    marginTop: 4,
                  }}
                >
                  Name: <strong>{confirmed.customerName}</strong> ·{" "}
                  {confirmed.phone}
                </span>
              </div>
              <div style={{ textAlign: "right" }}>
                <span
                  style={{
                    display: "inline-block",
                    padding: "6px 12px",
                    borderRadius: 999,
                    background:
                      confirmed.paymentMethod === "ONLINE"
                        ? "var(--green-soft)"
                        : "var(--maroon-soft)",
                    color:
                      confirmed.paymentMethod === "ONLINE"
                        ? "var(--green-dark)"
                        : "var(--maroon-dark)",
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  {confirmed.paymentMethod === "ONLINE"
                    ? `Paid Online · Ref ${confirmed.upiRef}`
                    : `COT · Pay ₹${confirmed.total} Cash on Takeaway`}
                </span>
                <span
                  style={{
                    display: "block",
                    fontSize: 12,
                    color: "var(--ink-muted)",
                    marginTop: 6,
                  }}
                >
                  Slot: {confirmed.pickupSlot} · {confirmed.dateLabel},{" "}
                  {confirmed.createdAt}
                </span>
              </div>
            </div>

            <div
              style={{
                padding: 16,
                borderRadius: 16,
                background: "var(--canvas)",
                border: "1px solid var(--border)",
                marginBottom: 20,
              }}
            >
              <strong style={{ display: "block", marginBottom: 10, fontSize: 14 }}>
                Order &amp; Payment Details
              </strong>
              {confirmed.items.map((item) => (
                <div className="summary-line" key={item.name}>
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <strong>₹{item.price * item.quantity}</strong>
                </div>
              ))}
              <div className="summary-line">
                <span>Payment Mode</span>
                <strong>
                  {confirmed.paymentMethod === "ONLINE"
                    ? `Online (${confirmed.upiRef})`
                    : "Cash on Takeaway (COT)"}
                </strong>
              </div>
              <div className="summary-line total">
                <span>
                  {confirmed.paymentMethod === "ONLINE"
                    ? "Total Paid Online"
                    : "Total Due on Takeaway (COT)"}
                </span>
                <span style={{ color: "var(--green-dark)" }}>
                  ₹{confirmed.total}
                </span>
              </div>
              {confirmed.notes ? (
                <p
                  style={{
                    margin: "10px 0 0",
                    fontSize: 12,
                    color: "var(--ink-muted)",
                  }}
                >
                  <strong>Kitchen Note:</strong> {confirmed.notes}
                </p>
              ) : null}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => void downloadReceiptPdf(confirmed)}
              >
                Download PDF Receipt ↓
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn btn-maroon"
              >
                Send on WhatsApp ({BUSINESS.phoneDisplay})
              </a>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => window.print()}
              >
                Print Slip
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setConfirmed(null)}
              >
                New Takeaway Order
              </button>
            </div>

            <p
              style={{
                margin: "16px 0 0",
                fontSize: 12,
                color: "var(--ink-muted)",
              }}
            >
              Support:{" "}
              <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a> ·
              FSSAI: {BUSINESS.fssai} · MSME: {BUSINESS.msme}
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-block">
      <div className="container">
        <div
          className="checkout-notice"
          style={
            hydrated && !shopStatus.isOpen
              ? {
                  background: "#fff3cd",
                  borderColor: "#e6c76d",
                  color: "#5c3d00",
                }
              : undefined
          }
        >
          <div>
            <strong>
              Shop &amp; Takeaway Hours: {BUSINESS.hoursLabel} (No Delivery)
            </strong>
            <span>{shopStatus.detailMessage}</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              flexWrap: "wrap",
            }}
          >
            <span
              className="mini-pill"
              style={{
                background:
                  hydrated && shopStatus.isOpen ? "var(--green-soft)" : "#fff",
                color:
                  hydrated && shopStatus.isOpen
                    ? "var(--green-dark)"
                    : "var(--maroon-dark)",
              }}
            >
              {shopStatus.shortLabel}
            </span>
            <a
              href={BUSINESS.zomatoUrl}
              target="_blank"
              rel="noreferrer"
              className="mini-pill"
              style={{ background: "#fff", color: "var(--maroon-dark)" }}
            >
              Order on Zomato ↗
            </a>
          </div>
        </div>

        <div className="checkout-grid">
          <form className="panel" onSubmit={handlePlaceOrder} noValidate>
            <h2>1. Pickup &amp; Contact Details</h2>
            <p className="panel-lead">
              Order &amp; takeaway counter open{" "}
              <strong>Monday to Saturday, 7:30 PM – 10:30 PM</strong> (Sunday
              closed).
            </p>

            <div className="form-grid" style={{ marginBottom: 22 }}>
              <div className="field">
                <label htmlFor="customer-name">Full Name *</label>
                <input
                  id="customer-name"
                  type="text"
                  className="input"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Karthik Sundaram"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="customer-phone">Mobile / WhatsApp *</label>
                <input
                  id="customer-phone"
                  type="tel"
                  className="input"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit number"
                  required
                />
              </div>

              <div className="field field-full">
                <label>
                  Select Evening Takeaway Pickup Slot (Mon–Sat · 7:30 PM – 10:30
                  PM)
                </label>
                <div className="slot-grid">
                  {PICKUP_SLOTS.map((slot) => (
                    <button
                      type="button"
                      key={slot.id}
                      className={`choice-card ${
                        pickupSlot === slot.title ? "selected" : ""
                      }`}
                      onClick={() => setPickupSlot(slot.title)}
                    >
                      <strong>{slot.title}</strong>
                      <span>{slot.sub}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="field field-full">
                <label htmlFor="kitchen-notes">
                  Kitchen / Packing Note (optional)
                </label>
                <input
                  id="kitchen-notes"
                  type="text"
                  className="input"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Less spicy, pack sambar separately"
                />
              </div>
            </div>

            <h2>2. Choose Payment Mode</h2>
            <p className="panel-lead">
              We support Online Payment and Cash on Takeaway (COT) only.
            </p>

            <div className="payment-options">
              <button
                type="button"
                className={`choice-card ${
                  paymentMethod === "ONLINE" ? "selected" : ""
                }`}
                onClick={() => setPaymentMethod("ONLINE")}
              >
                <strong>Online Payment</strong>
                <span>Pay now via UPI / GPay / PhonePe / Card</span>
              </button>

              <button
                type="button"
                className={`choice-card ${
                  paymentMethod === "COT" ? "selected" : ""
                }`}
                onClick={() => setPaymentMethod("COT")}
              >
                <strong>Cash on Takeaway (COT)</strong>
                <span>Pay cash when collecting at our counter</span>
              </button>
            </div>

            {paymentMethod === "ONLINE" ? (
              <div className="payment-box">
                <strong
                  style={{ display: "block", fontSize: 14, marginBottom: 4 }}
                >
                  Pay ₹{subtotal} via UPI / Online Transfer
                </strong>
                <span style={{ fontSize: 12, color: "var(--ink-muted)" }}>
                  Pay to our UPI ID below or launch your UPI app, then enter
                  your UPI Reference ID (optional) and confirm.
                </span>

                <div className="upi-row">
                  <div>
                    <span
                      style={{
                        display: "block",
                        fontSize: 11,
                        color: "var(--ink-muted)",
                      }}
                    >
                      CookOnStay UPI ID
                    </span>
                    <strong style={{ fontSize: 14 }}>{UPI_ID}</strong>
                  </div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={handleCopyUpi}
                    >
                      {upiCopied ? "Copied ✓" : "Copy UPI ID"}
                    </button>
                    {subtotal > 0 ? (
                      <a href={upiLink} className="btn btn-maroon btn-sm">
                        Open UPI App
                      </a>
                    ) : null}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="upi-ref">
                    UPI / Transaction Reference (optional)
                  </label>
                  <input
                    id="upi-ref"
                    type="text"
                    className="input"
                    value={upiRef}
                    onChange={(e) => setUpiRef(e.target.value)}
                    placeholder="e.g. 435189201442"
                  />
                </div>
              </div>
            ) : (
              <div className="payment-box">
                <strong
                  style={{ display: "block", fontSize: 14, marginBottom: 4 }}
                >
                  Cash on Takeaway (COT) Selected
                </strong>
                <span style={{ fontSize: 13, color: "var(--ink-muted)" }}>
                  No online payment required now. Please pay{" "}
                  <strong>₹{subtotal}</strong> in cash directly at our Madurai
                  pickup counter when collecting your parcel.
                </span>
              </div>
            )}

            {error ? (
              <p className="error-text" role="alert" style={{ marginBottom: 14 }}>
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: "100%" }}
              disabled={!hydrated || !shopStatus.isOpen}
            >
              {!hydrated
                ? "Checking shop hours..."
                : !shopStatus.isOpen
                  ? shopStatus.isSunday
                    ? "Closed Today (Sunday) · Opens Mon 7:30 PM"
                    : "Order Button Opens Mon–Sat · 7:30 PM – 10:30 PM"
                  : paymentMethod === "ONLINE"
                    ? `Confirm Online Payment & Get Token (₹${subtotal}) →`
                    : `Confirm Cash on Takeaway Order (₹${subtotal}) →`}
            </button>

            <p
              style={{
                margin: "12px 0 0",
                fontSize: 11.5,
                color: "var(--ink-muted)",
                textAlign: "center",
              }}
            >
              By placing an order, you agree to our{" "}
              <Link
                href="/terms-and-conditions"
                style={{ textDecoration: "underline" }}
              >
                Terms &amp; Conditions
              </Link>
              ,{" "}
              <Link
                href="/refund-policy"
                style={{ textDecoration: "underline" }}
              >
                Refund Policy
              </Link>{" "}
              &amp;{" "}
              <Link
                href="/privacy-policy"
                style={{ textDecoration: "underline" }}
              >
                Privacy Policy
              </Link>
              . Need help?{" "}
              <a
                href={BUSINESS.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                style={{ textDecoration: "underline" }}
              >
                WhatsApp {BUSINESS.phoneDisplay}
              </a>
              .
            </p>
          </form>

          <aside className="panel checkout-summary-col">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 10,
                marginBottom: 6,
              }}
            >
              <h2>Items &amp; Bill Summary</h2>
              <Link
                href="/products"
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: "var(--green)",
                }}
              >
                + Add More Items
              </Link>
            </div>
            <p className="panel-lead">
              Self-pickup at Periyar, Madurai ({BUSINESS.hoursLabel}).
            </p>

            {!hydrated ? (
              <p style={{ fontSize: 13, color: "var(--ink-muted)" }}>
                Loading your takeaway bag...
              </p>
            ) : items.length === 0 ? (
              <div
                style={{
                  padding: "22px 16px",
                  borderRadius: 16,
                  background: "var(--canvas)",
                  border: "1px dashed var(--border-strong)",
                  textAlign: "center",
                }}
              >
                <strong style={{ display: "block", marginBottom: 4 }}>
                  Your takeaway bag is empty
                </strong>
                <span style={{ fontSize: 13, color: "var(--ink-muted)" }}>
                  Quick-add favourites below or visit the full menu.
                </span>
              </div>
            ) : (
              <div style={{ display: "grid", gap: 10, marginBottom: 16 }}>
                {items.map(({ product, quantity }) => (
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
                ))}
              </div>
            )}

            <div style={{ marginTop: 14 }}>
              <div className="summary-line">
                <span>Items Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="summary-line">
                <span>Takeaway Packing</span>
                <span style={{ color: "var(--green-dark)", fontWeight: 700 }}>
                  Free
                </span>
              </div>
              <div className="summary-line">
                <span>Delivery</span>
                <span>Not Available (Takeaway Only)</span>
              </div>
              <div className="summary-line total">
                <span>Total Payable</span>
                <span style={{ color: "var(--green-dark)" }}>₹{subtotal}</span>
              </div>
            </div>

            {quickAddProducts.length > 0 ? (
              <div style={{ marginTop: 22 }}>
                <strong style={{ fontSize: 13, color: "var(--ink)" }}>
                  Add More to Your Takeaway
                </strong>
                <div className="quick-add-grid">
                  {quickAddProducts.map((product) => (
                    <button
                      type="button"
                      key={product.id}
                      className="quick-add-chip"
                      onClick={() => addItem(product.id, 1)}
                    >
                      <span className="quick-add-thumb">
                        <Image
                          src={product.image}
                          alt={product.alt}
                          fill
                          quality={90}
                          sizes="48px"
                        />
                      </span>
                      <span style={{ flex: 1, minWidth: 0 }}>
                        <strong
                          style={{
                            display: "block",
                            fontSize: 12.5,
                            color: "var(--ink)",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {product.name}
                        </strong>
                        <span
                          style={{
                            fontSize: 11.5,
                            color: "var(--green)",
                            fontWeight: 800,
                          }}
                        >
                          + ₹{product.price}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      </div>
    </section>
  );
}
