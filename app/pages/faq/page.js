import Link from "next/link";
const groups = [
 {title:"Products & Tea",items:[
  ["How long is the best-before date for the tea?","The best-before date for HATOHA tea products is approximately 3 months or more at the time of shipment."],
  ["How can I brew the tea properly?",<>Please refer to <Link href="/blogs/hint">HATOHA&apos;S RECIPE in Tea Tips</Link>. We have videos showing how to brew deep-steamed sencha, hojicha, Japanese black tea, matcha, matcha latte and more. The optimal amount of tea leaves, water, water temperature and steeping time for HATOHA products are also listed on each package.</>],
  ["Can I purchase products to resell?",<>We also offer wholesale. Please contact us through <Link href="/pages/contact">CONTACT</Link> first.</>]
 ]},
 {title:"Returns, Exchanges, and Cancellations",items:[
  ["Can I cancel my order?","We do not accept returns, exchanges or cancellations for customer convenience. Thank you for your understanding."],
  ["Can I return or exchange the products I received?",<>We accept returns and exchanges only if the product is incorrect or damaged. Please contact us through <Link href="/pages/contact">CONTACT</Link> within 7 days of receiving the product. After confirming the details, we will promptly replace the product with a new one.</>]
 ]},
 {title:"Payment",items:[["What payment methods are available?","The demonstration store displays credit/debit card, PayPal and Shop Pay options. No real payment is processed by this university project."]]},
 {title:"Shipping",items:[["How much is the shipping fee?","Shipping fees depend on the order total and delivery destination. The original HATOHA store provides its shipping details during checkout."],["Can I order from outside Japan?","International shipping availability, costs and delivery times depend on the destination. Please check the information shown during checkout on the official store."]]},
 {title:"Other",items:[["Do I need to register as a member to place an order?","The original store allows guest checkout. This demonstration checkout does not require account registration."],["Can I purchase products in bulk or as corporate gifts?",<>Please see <a href="https://tea-hatoha.com/en/pages/purchase" target="_blank" rel="noreferrer">Bulk Orders &amp; Corporate Gifts</a> or contact HATOHA.</>]]}
];
export default function FAQPage(){return <main className="info-page faq-page"><header className="editorial-heading"><h1>Frequently Asked Questions</h1><p>Answers to common questions about HATOHA products, orders and shopping.</p></header><div className="faq-content">{groups.map(group=><section className="faq-group" key={group.title}><h2>【{group.title}】</h2>{group.items.map(([q,a])=><article className="faq-item" key={q}><h3>Q. {q}</h3><p>A. {a}</p></article>)}</section>)}</div></main>}
