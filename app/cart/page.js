
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "../components/CartProvider";
import { formatPrice } from "../data/products";

export default function CartPage() {
  const { items, applyCartChanges } = useCart();

  const [draftItems, setDraftItems] = useState([]);

  // Keep the draft synchronized with the actual cart.
  useEffect(() => {
    setDraftItems(
      items.map(item => ({
        ...item,
        draftQuantity: item.quantity,
        markedForRemoval: false
      }))
    );
  }, [items]);

  // The subtotal remains based on the actual cart until Update Cart.
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const changeQuantity = (id, amount) => {
    setDraftItems(current =>
      current.map(item =>
        item.id === id
          ? {
              ...item,
              draftQuantity: Math.max(1, item.draftQuantity + amount)
            }
          : item
      )
    );
  };

  const toggleRemoval = id => {
    setDraftItems(current =>
      current.map(item =>
        item.id === id
          ? { ...item, markedForRemoval: !item.markedForRemoval }
          : item
      )
    );
  };

  const updateCart = () => {
    const updatedItems = draftItems
      .filter(item => !item.markedForRemoval)
      .map(({ draftQuantity, markedForRemoval, ...item }) => ({
        ...item,
        quantity: draftQuantity
      }));

    applyCartChanges(updatedItems);
  };

  const hasChanges = draftItems.some(item =>
    item.markedForRemoval || item.draftQuantity !== item.quantity
  );

  return (
    <main className="editorial-page cart-page">
      <header className="editorial-heading">
        <h1>Your Cart</h1>
      </header>

      {!items.length ? (
        <div className="empty-state">
          <p>Your cart is currently empty.</p>
          <Link className="outline-link" href="/collections/all">
            CONTINUE SHOPPING
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {draftItems.map(item => (
              <article
                className={`cart-item ${item.markedForRemoval ? "cart-item-removing" : ""}`}
                key={item.id}
              >
                <Link href={`/products/${item.id}`}>
                  <img
                    src={item.image || "/images/product-lineup.jpg"}
                    alt={item.name}
                  />
                </Link>

                <div className="cart-item-info">
                  <h2>
                    <Link href={`/products/${item.id}`}>
                      {item.name}
                    </Link>
                  </h2>

                  <p>{formatPrice(item.price)}</p>

                  <div className="cart-quantity">
                    <button
                      type="button"
                      onClick={() => changeQuantity(item.id, -1)}
                      disabled={item.markedForRemoval || item.draftQuantity <= 1}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>

                    <span>{item.draftQuantity}</span>

                    <button
                      type="button"
                      onClick={() => changeQuantity(item.id, 1)}
                      disabled={item.markedForRemoval}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>

                    <button
                      type="button"
                      className="remove-item"
                      onClick={() => toggleRemoval(item.id)}
                    >
                      {item.markedForRemoval ? "Undo" : "Remove"}
                    </button>
                  </div>

                  {item.markedForRemoval && (
                    <small className="cart-removal-message">
                      This item will be removed when you update your cart.
                    </small>
                  )}
                </div>

                {/* This amount stays unchanged until Update Cart is clicked. */}
                <strong>
                  {formatPrice(item.price * item.quantity)}
                </strong>
              </article>
            ))}
          </div>

          <div className="cart-summary">
            <p>
              Subtotal
              <strong>{formatPrice(subtotal)}</strong>
            </p>

            <small>
              Shipping and taxes are calculated at checkout.
            </small>

            <div className="cart-action-buttons">
              <button
                type="button"
                className="outline-link update-cart-button"
                onClick={updateCart}
                disabled={!hasChanges}
              >
                UPDATE CART
              </button>

              <Link className="checkout-button" href="/checkout">
                PROCEED TO CHECKOUT
              </Link>
            </div>
          </div>
        </>
      )}
    </main>
  );
}
