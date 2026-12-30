
"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "../components/CartProvider";
import { formatPrice } from "../data/products";

function SectionHeading({ icon, children }) {
  const paths = {
    contact: <><circle cx="12" cy="8" r="4" /><path d="M4 21v-2a8 8 0 0 1 16 0v2" /></>,
    delivery: <><path d="M3 6h12v12H3z" /><path d="M15 10h4l3 4v4h-7z" /><circle cx="7.5" cy="19" r="1.5" /><circle cx="18.5" cy="19" r="1.5" /></>,
    shipping: <><path d="M3 7h18v13H3z" /><path d="M7 7V4h10v3M3 12h18" /></>,
    payment: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></>,
    billing: <><path d="M4 3h16v18H4z" /><path d="M8 8h8M8 12h8M8 16h5" /></>
  };

  return (
    <div className="checkout-section-heading">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {paths[icon]}
      </svg>
      <h2>{children}</h2>
    </div>
  );
}

function PaymentBrands() {
  return (
    <div className="checkout-payment-brands" aria-label="Payment methods shown for demonstration">
      <span className="brand-visa">VISA</span>
      <span className="brand-mastercard"><i /><i /></span>
      <span className="brand-amex">AMEX</span>
      <span className="brand-paypal">PayPal</span>
    </div>
  );
}

export default function CheckoutPage() {
  const { items, clearCart } = useCart();

  const [placed, setPlaced] = useState(false);
  const [method, setMethod] = useState("Credit / Debit Card");
  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState(false);
  const [billingAddress, setBillingAddress] = useState("same");
  const [saveInformation, setSaveInformation] = useState(false);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const wholesaleItem = items.find(
    item => item.id === "premium-uji-matcha-1kg"
  );

  const wholesaleQuantity = wholesaleItem?.quantity || 0;
  const eligibleSubtotal = wholesaleItem
    ? wholesaleItem.price * wholesaleItem.quantity
    : 0;

  const code = coupon.trim().toUpperCase();
  const isWholesaleCode = code.startsWith("WHOLESALE");

  let discountRate = 0;

  if (code === "HATOHA10" || code === "TEA10") {
    discountRate = 0.10;
  } else if (code === "CRAFT20") {
    discountRate = 0.20;
  } else if (code === "WHOLESALE10" && wholesaleQuantity >= 10) {
    discountRate = 0.10;
  } else if (code === "WHOLESALE5" && wholesaleQuantity >= 5) {
    discountRate = 0.05;
  } else if (code === "WHOLESALE3" && wholesaleQuantity >= 3) {
    discountRate = 0.03;
  }

  const discountBase = isWholesaleCode ? eligibleSubtotal : subtotal;
  const discount =
    applied && discountRate
      ? Math.round(discountBase * discountRate)
      : 0;

  const total = subtotal - discount;
  const wholesaleDiscount =
    applied && isWholesaleCode && wholesaleItem ? discount : 0;

  if (placed) {
    return (
      <main className="info-page">
        <section className="info-content narrow">
          <h1>Thank You</h1>
          <p>
            Your demonstration order has been recorded.
            No payment was processed.
          </p>
          <Link className="outline-link" href="/collections/all">
            CONTINUE SHOPPING
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="checkout-brand">
        <Link href="/">
          <img src="/images/hatoha-logo.png" alt="HATOHA" />
        </Link>

        <Link href="/cart" className="checkout-cart-link" aria-label="Return to cart">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 1.9-1.4L22 8H6" />
            <circle cx="10" cy="21" r="1" />
            <circle cx="18" cy="21" r="1" />
          </svg>
        </Link>
      </div>

      {!items.length ? (
        <div className="empty-state">
          <h1>Your cart is empty</h1>
          <Link href="/collections/all">Continue shopping</Link>
        </div>
      ) : (
        <div className="checkout-layout">
          <form
            className="checkout-form"
            onSubmit={event => {
              event.preventDefault();
              clearCart();
              setPlaced(true);
            }}
          >
            <p className="checkout-breadcrumb">
              <Link href="/cart">Cart</Link> / Information / Shipping / Payment
            </p>

            <div className="checkout-contact-heading">
              <SectionHeading icon="contact">Contact</SectionHeading>
              <Link href="/account/login" className="checkout-signin-link">
                Sign in
              </Link>
            </div>

            <input
              type="email"
              placeholder="Email"
              autoComplete="email"
              required
            />

            <label className="checkout-checkbox">
              <input type="checkbox" />
              Email me with news and offers
            </label>

            <SectionHeading icon="delivery">Delivery</SectionHeading>

            <div className="checkout-two-fields">
              <input placeholder="First name" autoComplete="given-name" required />
              <input placeholder="Last name" autoComplete="family-name" required />
            </div>

            <input placeholder="Address" autoComplete="street-address" required />
            <input placeholder="Apartment, suite, etc. (optional)" />

            <div className="checkout-two-fields">
              <input placeholder="City" autoComplete="address-level2" required />
              <input placeholder="Postal code" autoComplete="postal-code" required />
            </div>

            <input
              placeholder="Country / Region"
              defaultValue="Pakistan"
              autoComplete="country-name"
              required
            />

            <input
              type="tel"
              placeholder="Phone"
              autoComplete="tel"
              pattern="[0-9 +()-]+"
              title="Enter a valid phone number using digits."
              required
            />

            <label className="checkout-checkbox checkout-save-info">
              <input
                type="checkbox"
                checked={saveInformation}
                onChange={event => setSaveInformation(event.target.checked)}
              />
              Save my information for a faster checkout next time
            </label>

            <SectionHeading icon="shipping">Shipping method</SectionHeading>

            <div className="checkout-choice">
              Standard shipping
              <span>Calculated at checkout</span>
            </div>

            <SectionHeading icon="payment">Payment</SectionHeading>

            <p className="checkout-muted">
              All transactions are secure and encrypted.
              This is a demonstration checkout only.
            </p>

            <PaymentBrands />

            <div className="checkout-payment-options">
              {["Credit / Debit Card", "PayPal", "Cash on Delivery"].map(option => (
                <label key={option}>
                  <input
                    type="radio"
                    name="payment"
                    checked={method === option}
                    onChange={() => setMethod(option)}
                  />
                  {option}
                </label>
              ))}
            </div>

            {method === "Credit / Debit Card" && (
              <div className="checkout-card-fields">
                <input placeholder="Card number (demo)" inputMode="numeric" />
                <div className="checkout-two-fields">
                  <input placeholder="MM / YY" />
                  <input placeholder="Security code" />
                </div>
                <input placeholder="Name on card" />
              </div>
            )}

            {method === "PayPal" && (
              <p className="checkout-payment-note">
                PayPal is shown as a demonstration payment option.
                No PayPal transaction will be started.
              </p>
            )}

            {method === "Cash on Delivery" && (
              <p className="checkout-payment-note">
                Cash on Delivery selected for this demonstration order.
              </p>
            )}

            <SectionHeading icon="billing">Billing address</SectionHeading>

            <div className="checkout-billing-options">
              <label>
                <input
                  type="radio"
                  name="billing"
                  checked={billingAddress === "same"}
                  onChange={() => setBillingAddress("same")}
                />
                Same as shipping address
              </label>

              <label>
                <input
                  type="radio"
                  name="billing"
                  checked={billingAddress === "different"}
                  onChange={() => setBillingAddress("different")}
                />
                Use a different billing address
              </label>
            </div>

            {billingAddress === "different" && (
              <div className="checkout-billing-fields">
                <div className="checkout-two-fields">
                  <input placeholder="First name" required />
                  <input placeholder="Last name" required />
                </div>
                <input placeholder="Address" required />
                <input placeholder="Apartment, suite, etc. (optional)" />
                <div className="checkout-two-fields">
                  <input placeholder="City" required />
                  <input placeholder="Postal code" required />
                </div>
                <input placeholder="Country / Region" defaultValue="Pakistan" required />
                <input type="tel" placeholder="Phone (optional)" pattern="[0-9 +()-]+" />
              </div>
            )}

            <button className="checkout-place-order" type="submit">
              COMPLETE DEMO ORDER · {formatPrice(total)}
            </button>

            <p className="checkout-demo-note">
              Demo only — no real payment will be collected or processed.
              Codes: HATOHA10, TEA10, CRAFT20, WHOLESALE3, WHOLESALE5 and WHOLESALE10.
            </p>
          </form>

          <aside className="checkout-summary">
            <h2>Order summary</h2>

            {items.map(item => {
              const isEligible = item.id === "premium-uji-matcha-1kg";
              const lineSubtotal = item.price * item.quantity;
              const lineDiscount = isEligible ? wholesaleDiscount : 0;

              return (
                <div className="checkout-product" key={item.id}>
                  <img
                    src={item.image || "/images/product-lineup.jpg"}
                    alt={item.name}
                  />

                  <span className="checkout-quantity-badge">{item.quantity}</span>

                  <div className="checkout-product-details">
                    <p>{item.name}</p>

                    {lineDiscount > 0 && (
                      <div className="checkout-line-discount">
                        <span>{code}</span>
                        <span>−{formatPrice(lineDiscount)}</span>
                      </div>
                    )}

                    {lineDiscount > 0 ? (
                      <div className="checkout-line-prices">
                        <del>{formatPrice(lineSubtotal)}</del>
                        <strong>{formatPrice(lineSubtotal - lineDiscount)}</strong>
                      </div>
                    ) : (
                      <strong>{formatPrice(lineSubtotal)}</strong>
                    )}
                  </div>
                </div>
              );
            })}

            <div className="checkout-coupon">
              <input
                value={coupon}
                onChange={event => {
                  setCoupon(event.target.value);
                  setApplied(false);
                }}
                placeholder="Discount code or gift card"
              />
              <button type="button" onClick={() => setApplied(true)}>
                APPLY
              </button>
            </div>

            {applied && (
              <p className={discount ? "coupon-success" : "coupon-error"}>
                {discount
                  ? `${code} applied: ${Math.round(discountRate * 100)}% off.`
                  : isWholesaleCode
                    ? `${code} requires the matching quantity of Premium First Flush Uji Matcha 1kg.`
                    : "That discount code is not valid."}
              </p>
            )}

            <div className="checkout-total-row">
              <span>Subtotal</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>

            {discount > 0 && (
              <div className="checkout-total-row">
                <span>{code}</span>
                <strong>−{formatPrice(discount)}</strong>
              </div>
            )}

            <div className="checkout-total-row grand-total">
              <span>Total</span>
              <strong>{formatPrice(total)}</strong>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}
