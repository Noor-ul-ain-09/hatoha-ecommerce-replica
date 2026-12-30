"use client";
import {useState} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {useCart} from "./CartProvider";
import {formatPrice} from "../data/products";
export default function SiteHeader(){
 const pathname = usePathname();
 if (pathname === "/checkout") return null;
 const {items,updateQuantity,removeItem}=useCart();
 const [cartOpen,setCartOpen]=useState(false);
 const [instructions,setInstructions]=useState("");
 const total=items.reduce((sum,item)=>sum+item.price*item.quantity,0);
 return <>
  <div className="top-bar">JAPANESE TEA HOUSE HATOHA</div>
  <header className="main-header">
   <Link href="/" className="logo"><img src="/images/hatoha-logo.png" alt="HATOHA"/></Link>
   <div className="header-right">
    <div className="header-top-tools"><select className="language-selector" defaultValue="English" aria-label="Language"><option>English</option><option>日本語</option></select><Link className="header-cart-page-link" href="/cart" aria-label="Open your cart page"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 1.9-1.4L22 8H6"/><circle cx="10" cy="21" r="1"/><circle cx="18" cy="21" r="1"/></svg></Link></div>
    <nav className="navigation">
     <div className="nav-item"><Link href="/collections">PRODUCTS</Link><div className="dropdown-menu"><Link href="/collections/teabag">TEA BAGS</Link><Link href="/collections/leaf">LEAF</Link><Link href="/collections/powder">ORGANIC MATCHA FROM KYOTO</Link><Link href="/collections/sweets">SWEETS</Link><Link href="/collections/teaware">TEAWARE</Link><Link href="/collections/set">SETS</Link><Link href="/collections/event">EVENTS</Link><Link href="/collections/all">PRODUCT LIST</Link><Link href="/search">SEARCH</Link></div></div>
     
     <div className="nav-item"><Link href="/collections/wholesale">WHOLESALE</Link></div>
     <div className="nav-item"><Link href="/pages/experience">EXPERIENCES</Link><div className="dropdown-menu"><Link href="/pages/otonami">OTONAMI FOR JAPANESE USERS</Link><Link href="/pages/wabunka">FOR FOREIGNERS WABUNKA</Link></div></div>
     <div className="nav-item"><Link href="/blogs/news">ARTICLE</Link><div className="dropdown-menu"><Link href="/blogs/news">NEWS</Link><Link href="/blogs/tips">TIPS</Link></div></div>
     <div className="nav-item"><Link href="/pages/about">ABOUT HATOHA</Link><div className="dropdown-menu"><Link href="/pages/concept">CONCEPT</Link><Link href="/pages/profile">PROFILE</Link></div></div>
     <Link href="/pages/contact">CONTACT US</Link>
     <button className="header-cart-trigger" onClick={()=>setCartOpen(true)}>CART{total>0?` (${formatPrice(total)})`:""}</button>
    </nav>
   </div>
  </header>
  {cartOpen&&<div className="cart-modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setCartOpen(false)}}><section className="cart-modal" role="dialog" aria-modal="true" aria-label="Your Cart">
   <header className="cart-modal-header"><h2>Your Cart</h2><button onClick={()=>setCartOpen(false)} aria-label="Close cart">×</button></header>
   {!items.length?<div className="cart-modal-empty"><p>Your cart is empty</p><Link href="/collections/all" onClick={()=>setCartOpen(false)}>CONTINUE SHOPPING</Link></div>:<>
    <div className="cart-modal-items">{items.map(item=><article className="cart-modal-item" key={item.id}><Link href={`/products/${item.id}`} onClick={()=>setCartOpen(false)}><img src={item.image||"/images/product-lineup.jpg"} alt={item.name}/></Link><div className="cart-modal-item-name"><h3><Link href={`/products/${item.id}`} onClick={()=>setCartOpen(false)}>{item.name}</Link></h3><button onClick={()=>removeItem(item.id)}>REMOVE</button></div><strong>{formatPrice(item.price)}</strong><div className="cart-modal-quantity"><button onClick={()=>updateQuantity(item.id,item.quantity-1)} aria-label="Decrease">−</button><span>{item.quantity}</span><button onClick={()=>updateQuantity(item.id,item.quantity+1)} aria-label="Increase">+</button></div><strong>{formatPrice(item.price*item.quantity)}</strong></article>)}</div>
    <div className="cart-modal-instructions"><label htmlFor="cart-instructions">Special instructions for seller</label><textarea id="cart-instructions" rows="3" value={instructions} onChange={e=>setInstructions(e.target.value)}/></div>
    <div className="cart-modal-subtotal"><span>SUBTOTAL</span><strong>{formatPrice(total)}</strong><em>Shipping &amp; taxes calculated at checkout</em></div>
    <Link className="cart-modal-checkout" href="/checkout" onClick={()=>setCartOpen(false)}>CHECK OUT</Link>
    <div className="cart-modal-payments"><a href="https://shop.app/" target="_blank" rel="noopener noreferrer">shop Pay</a><a href="https://www.paypal.com/checkoutnow" target="_blank" rel="noopener noreferrer">PayPal</a></div>
   </>}
  </section></div>}
 </>;
}
