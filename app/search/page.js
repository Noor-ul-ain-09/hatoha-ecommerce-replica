"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { products, formatPrice } from "../data/products";
export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const results = useMemo(() => {
    const q = submittedQuery.trim().toLowerCase();
    if (!q) return [];
    return products.filter((p) => !p.soldOut && `${p.name} ${p.description || ""} ${p.category || ""} ${p.searchTerms || ""}`.toLowerCase().includes(q));
  }, [submittedQuery]);
  return <main className="search-page">
    <header className="search-page-heading">
      <h1>{submittedQuery && results.length === 0 ? `No search results were found for “${submittedQuery}”.` : "Search for products on our site"}</h1>
      <form className="search-form" onSubmit={(e) => { e.preventDefault(); setSubmittedQuery(query.trim()); }}>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" aria-label="Search products" />
        <button type="submit" aria-label="Search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg></button>
      </form>
    </header>
    {submittedQuery && results.length > 0 && <section className="search-result-list" aria-live="polite">{results.map((product) => <article className="search-result-row" key={product.id}>
      <Link className="search-result-image" href={`/products/${product.id}`}><img src={product.image || "/images/product-lineup.jpg"} alt={product.name}/></Link>
      <div className="search-result-copy"><h2><Link href={`/products/${product.id}`}>{product.name}</Link></h2><strong>{formatPrice(product.price)}</strong><p>{product.searchDescription || product.description}</p></div>
    </article>)}</section>}
  </main>;
}
