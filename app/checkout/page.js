"use client";
import {useState} from "react";
import Link from "next/link";
import {useCart} from "../components/CartProvider";
import {formatPrice} from "../data/products";
export default function CheckoutPage(){
 const {items,clearCart}=useCart();const [placed,setPlaced]=useState(false);const [method,setMethod]=useState("Credit / Debit Card");const [coupon,setCoupon]=useState("");const [applied,setApplied]=useState(false);
 const subtotal=items.reduce((s,x)=>s+x.price*x.quantity,0);const code=coupon.trim().toUpperCase();const wholesaleKg=items.filter(x=>x.id==="premium-uji-matcha-1kg").reduce((s,x)=>s+x.quantity,0);const discountRate=code==="HATOHA10"||code==="TEA10"?0.10:code==="CRAFT20"?0.20:code==="WHOLESALE10"&&wholesaleKg>=10?0.10:code==="WHOLESALE5"&&wholesaleKg>=5?0.05:code==="WHOLESALE3"&&wholesaleKg>=3?0.03:0;const wholesaleCode=code.startsWith("WHOLESALE");const discount=applied&&discountRate?Math.round(subtotal*discountRate):0;const total=subtotal-discount;
 if(placed)return <main className="info-page"><section className="info-content narrow"><h1>Thank You</h1><p>Your demonstration order has been recorded. No payment was processed.</p><Link className="outline-link" href="/collections/all">CONTINUE SHOPPING</Link></section></main>;
 return <main className="checkout-page">
  <div className="checkout-brand"><Link href="/"><img src="/images/hatoha-logo.png" alt="HATOHA"/></Link></div>
  {!items.length?<div className="empty-state"><h1>Your cart is empty</h1><Link href="/collections/all">Continue shopping</Link></div>:<div className="checkout-layout">
   <form className="checkout-form" onSubmit={e=>{e.preventDefault();clearCart();setPlaced(true)}}>
    <p className="checkout-breadcrumb"><Link href="/cart">Cart</Link> / Information / Shipping / Payment</p>
    <h2>Contact</h2><input type="email" placeholder="Email" required/><label className="checkout-checkbox"><input type="checkbox"/> Email me with news and offers</label>
    <h2>Delivery</h2><div className="checkout-two-fields"><input placeholder="First name" required/><input placeholder="Last name" required/></div><input placeholder="Address" required/><input placeholder="Apartment, suite, etc. (optional)"/><div className="checkout-two-fields"><input placeholder="City" required/><input placeholder="Postal code" required/></div><input placeholder="Country / Region" defaultValue="Pakistan" required/><input type="tel" placeholder="Phone" required/>
    <h2>Shipping method</h2><div className="checkout-choice">Standard shipping <span>Calculated at checkout</span></div>
    <h2>Payment</h2><p className="checkout-muted">All transactions are secure and encrypted. This is a demonstration checkout only.</p>
    <div className="checkout-payment-options">{["Credit / Debit Card","PayPal","Cash on Delivery"].map(x=><label key={x}><input type="radio" checked={method===x} onChange={()=>setMethod(x)}/>{x}</label>)}</div>
    {method==="Credit / Debit Card"&&<div className="checkout-card-fields"><input placeholder="Card number (demo)" inputMode="numeric"/><div className="checkout-two-fields"><input placeholder="MM / YY"/><input placeholder="Security code"/></div><input placeholder="Name on card"/></div>}
    <button className="checkout-place-order" type="submit">PAY NOW · {formatPrice(total)}</button><p className="checkout-demo-note">Demo only — no real payment will be collected or processed. Demo codes: HATOHA10, TEA10, CRAFT20, WHOLESALE3 (3kg), WHOLESALE5 (5kg) and WHOLESALE10 (10kg).</p>
   </form>
   <aside className="checkout-summary"><h2>Order summary</h2>{items.map(x=><div className="checkout-product" key={x.id}><img src={x.image||"/images/product-lineup.jpg"} alt=""/><span className="checkout-quantity-badge">{x.quantity}</span><p>{x.name}</p><strong>{formatPrice(x.price*x.quantity)}</strong></div>)}
    <div className="checkout-coupon"><input value={coupon} onChange={e=>{setCoupon(e.target.value);setApplied(false)}} placeholder="Discount code or gift card"/><button type="button" onClick={()=>setApplied(true)}>APPLY</button></div>
    {applied&&<p className={discount?"coupon-success":"coupon-error"}>{discount?`${code} applied: ${Math.round(discountRate*100)}% off.`:wholesaleCode?`${code} requires the matching quantity of Premium First Flush Uji Matcha 1kg in your cart.`:"That discount code is not valid."}</p>}
    <div className="checkout-total-row"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>{discount>0&&<div className="checkout-total-row"><span>Discount</span><strong>−{formatPrice(discount)}</strong></div>}<div className="checkout-total-row grand-total"><span>Total</span><strong>{formatPrice(total)}</strong></div>
   </aside>
  </div>}
 </main>;
}
