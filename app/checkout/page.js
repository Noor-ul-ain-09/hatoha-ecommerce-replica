
"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "../components/CartProvider";
import { formatPrice } from "../data/products";

export default function CheckoutPage() {
  const { items, clearCart } = useCart();

  const [placed, setPlaced] = useState(false);
  const [method, setMethod] = useState("Credit / Debit Card");
  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState(false);
  const [billingAddress, setBillingAddress] = useState("same");
  const [saveInformation, setSaveInformation] = useState(false);
  const [showSignIn, setShowSignIn] = useState(false);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Wholesale discounts apply only to the eligible Uji Matcha product.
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

  const discountBase = isWholesaleCode
    ? eligibleSubtotal
    : subtotal;

  const discount =
    applied && discountRate
      ? Math.round(discountBase * discountRate)
      : 0;

  const total = subtotal - discount;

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

        <Link
          href="/cart"
          className="checkout-cart-link"
          aria-label="Return to cart"
        >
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
              <h2>Contact</h2>
              <button
                type="button"
                className="checkout-signin-link"
                onClick={() => setShowSignIn(!showSignIn)}
              >
                {showSignIn ? "Close sign in" : "Sign in"}
              </button>
            </div>

            {showSignIn && (
              <div className="checkout-signin-panel">
                <p>
                  Customer account sign-in will be connected
                  when account functionality is implemented.
                </p>
                <input
                  type="email"
                  placeholder="Email"
                  autoComplete="email"
                />
                <input
                  type="password"
                  placeholder="Password"
                  autoComplete="current-password"
                />
              </div>
            )}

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

            <h2>Delivery</h2>

            <div className="checkout-two-fields">
              <input
                placeholder="First name"
                autoComplete="given-name"
                required
              />
              <input
                placeholder="Last name"
                autoComplete="family-name"
                required
              />
            </div>

            <input
              placeholder="Address"
              autoComplete="street-address"
              required
            />

            <input placeholder="Apartment, suite, etc. (optional)" />

            <div className="checkout-two-fields">
              <input
                placeholder="City"
                autoComplete="address-level2"
                required
              />
              <input
                placeholder="Postal code"
                autoComplete="postal-code"
                required
              />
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

            <h2>Shipping method</h2>

            <div className="checkout-choice">
              Standard shipping
              <span>Calculated at checkout</span>
            </div>

            <h2>Payment</h2>

            <p className="checkout-muted">
              All transactions are secure and encrypted.
              This is a demonstration checkout only.
            </p>

            <div className="checkout-payment-options">
              {[
                "Credit / Debit Card",
                "PayPal",
                "Cash on Delivery"
              ].map(option => (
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
                <input
                  placeholder="Card number (demo)"
                  inputMode="numeric"
                />

                <div className="checkout-two-fields">
                  <input placeholder="MM / YY" />
                  <input placeholder="Security code" />
                </div>

                <input placeholder="Name on card" />
              </div>
            )}

            <h2>Billing address</h2>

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

                <input
                  placeholder="Country / Region"
                  defaultValue="Pakistan"
                  required
                />

                <input
                  type="tel"
                  placeholder="Phone (optional)"
                  pattern="[0-9 +()-]+"
                />
              </div>
            )}

            <button
              className="checkout-place-order"
              type="submit"
            >
              PAY NOW · {formatPrice(total)}
            </button>

            <p className="checkout-demo-note">
              Demo only — no real payment will be collected or processed.
              Demo codes: HATOHA10, TEA10, CRAFT20, WHOLESALE3 (3kg),
              WHOLESALE5 (5kg) and WHOLESALE10 (10kg).
            </p>

          </form>

          <aside className="checkout-summary">

            <h2>Order summary</h2>

            {items.map(item => (
              <div className="checkout-product" key={item.id}>
                <img
                  src={item.image || "/images/product-lineup.jpg"}
                  alt={item.name}
                />

                <span className="checkout-quantity-badge">
                  {item.quantity}
                </span>

                <p>{item.name}</p>

                <strong>
                  {formatPrice(item.price * item.quantity)}
                </strong>
              </div>
            ))}

            <div className="checkout-coupon">
              <input
                value={coupon}
                onChange={event => {
                  setCoupon(event.target.value);
                  setApplied(false);
                }}
                placeholder="Discount code or gift card"
              />

              <button
                type="button"
                onClick={() => setApplied(true)}
              >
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
                <span>Discount</span>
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
