import { products, categories } from "../data/products";
import ProductCard from "../data/ProductCard";

const sectionOrder = ["wholesale", "recommendations", "event", "sweets", "set", "teabag", "leaf", "powder", "teaware"];
export default function CollectionsPage() {
  const ordered = sectionOrder.map((slug) => categories.find((c) => c.slug === slug)).filter(Boolean);
  return <main className="collection-index-page">
    {ordered.map((category) => {
      const items = products.filter((product) => product.collections?.includes(category.slug) && !product.soldOut);
      return <section className={`collection-index-section collection-${category.slug}`} key={category.slug}>
        <a className="collection-index-heading" href={`/collections/${category.slug}`}><h1>{category.title} ›</h1></a>
        {category.description && <p className="collection-index-description">{category.description}</p>}
        {items.length > 0 && <div className="catalog-grid">{items.map((product) => <ProductCard key={product.id} product={product}/>)}</div>}
      </section>;
    })}
  </main>;
}
