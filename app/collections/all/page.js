
import { products } from "../../data/products";
import ProductCard from "../../data/ProductCard";

export default function ProductsPage() {
  return (
    <main className="category-page">
      <section className="category-heading-only">
        <h1>Products</h1>
      </section>

      <section className="category-products">
        <div className="category-products-toolbar">
          <p>{products.filter((product) => !product.soldOut).length} products</p>
        </div>

        <div className="catalog-grid">
          {products.filter((product) => !product.soldOut).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
