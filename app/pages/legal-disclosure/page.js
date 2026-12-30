
import Link from "next/link";

const details = [
  ["Seller", "Nihon Chaya HATOHA (demonstration store)"],
  ["Responsible operator", "To be confirmed"],
  ["Address", "To be confirmed by the store operator"],
  ["Telephone number", "To be confirmed by the store operator"],
  ["Email address", "Please use the Contact Us page for inquiries."],
  ["Website", "HATOHA demonstration e-commerce website"],
  ["Prices", "Product prices are displayed on their respective product pages. Applicable shipping charges, taxes and other fees should be shown before an order is confirmed."],
  ["Additional charges", "Shipping charges, customs duties and applicable taxes may depend on the destination and order."],
  ["Payment methods", "The demonstration checkout displays credit/debit card, PayPal and Cash on Delivery options. No actual payment is collected by this student project."],
  ["Payment timing", "No payment is processed in this demonstration project."],
  ["Delivery", "Delivery estimates and shipping charges depend on the destination and products ordered. Confirmed terms must be displayed before real sales begin."],
  ["Returns, exchanges and cancellations", "For damaged or incorrect items, contact the store with the order details. Final terms must be confirmed by the store operator before real sales begin."],
];

export default function Page() {
  return (
    <main className="policy-page legal-disclosure-page">
      <h1>Disclosure under the Act on Specified Commercial Transactions</h1>

      <p className="legal-intro">
        The following information is provided for this HATOHA replica.
        Operator details marked as pending must be replaced with verified
        business information before any real commercial use.
      </p>

      <table className="legal-disclosure-table">
        <tbody>
          {details.map(([label, value]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td>
                {label === "Email address" ? (
                  <>
                    {value} <Link href="/pages/contact">Contact Us</Link>
                  </>
                ) : value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
