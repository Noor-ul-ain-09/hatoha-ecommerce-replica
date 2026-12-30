
"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";

export default function SiteFooter() {
  const pathname = usePathname();
  const [subscribed, setSubscribed] = useState(false);

  if (pathname === "/checkout") return null;

  function handleSubscribe(event) {
    event.preventDefault();
    setSubscribed(true);
  }

  return (
    <footer className="site-footer">
      <div className="footer-columns">
        <div className="footer-shopping">
          <h3>SHOPPING GUIDE</h3>
          <a href="/pages/faq">FAQ</a>
          <a href="/pages/wholesale-inquiries">WHOLESALE INQUIRIES</a>
          <a href="/pages/bulk-orders">BULK ORDERS &amp; CORPORATE GIFTS</a>
          <a href="/pages/privacy-policy">PRIVACY POLICY</a>
          <a href="/pages/legal-disclosure">DISCLOSURE UNDER THE ACT ON SPECIFIED COMMERCIAL TRANSACTIONS</a>
          <a href="/pages/contact">CONTACT US</a>
        </div>

        <div className="footer-newsletter">
          <h3>Newsletter</h3>

          <p>
            Get free updates on HATOHA&apos;s new products and special offers.
          </p>

          <form onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="Your email address"
              aria-label="Your email address"
              required
            />
          
            <button type="submit">SUBSCRIBE</button>
          </form>
          
          {subscribed && (
            <p className="newsletter-success">
              Thank you for joining our mailing list!
            </p>
          )}
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copyright">
          <a href="https://tea-hatoha.com/" target="_blank" rel="noreferrer">
            © HATOHA 2026
          </a>
        </p>

        <div className="footer-payments">
          <img
            src="https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Paypay.svg/1280px-Paypay.svg.png"
            alt="PayPay"
            className="paypay-logo"
          />
          <img src="https://cdn.simpleicons.org/americanexpress" alt="American Express" />
          <img src="https://cdn.simpleicons.org/applepay" alt="Apple Pay" />
          <img src="https://cdn.simpleicons.org/googlepay" alt="Google Pay" />
          <img src="https://cdn.simpleicons.org/jcb" alt="JCB" />
          <img src="https://cdn.simpleicons.org/mastercard" alt="Mastercard" />
          <img src="https://cdn.simpleicons.org/paypal" alt="PayPal" />
          <img
            src="https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Shop_Pay_logo.svg/1920px-Shop_Pay_logo.svg.png"
            alt="Shop Pay"
            className="shoppay-logo"
          />
          <img src="https://cdn.simpleicons.org/visa" alt="Visa" />
        </div>

        <div className="footer-socials">
          <a href="https://www.facebook.com/tea.hatoha" target="_blank" rel="noreferrer" aria-label="Facebook">
            <img src="https://cdn.simpleicons.org/facebook/333333" alt="Facebook" />
          </a>

          <a href="https://www.instagram.com/tea.hatoha/" target="_blank" rel="noreferrer" aria-label="Instagram">
            <img src="https://cdn.simpleicons.org/instagram/333333" alt="Instagram" />
          </a>

          <a href="https://www.youtube.com/@%E6%97%A5%E6%9C%AC%E8%8C%B6%E5%B1%8B%E3%83%8F%E3%83%88%E3%83%8F" target="_blank" rel="noreferrer" aria-label="YouTube">
            <img src="https://cdn.simpleicons.org/youtube/333333" alt="YouTube" />
          </a>
        </div>
      </div>
    </footer>
  );
}
