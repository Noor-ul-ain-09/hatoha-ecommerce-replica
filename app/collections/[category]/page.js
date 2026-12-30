
import { products, categories } from "../../data/products";
import ProductCard from "../../data/ProductCard";
import { notFound } from "next/navigation";

export const instant = false;
export function generateStaticParams() {
  return categories.map((category) => ({
    category: category.slug,
  }));
}

export default async function CategoryPage({ params }) {
  const { category } = await params;

  const selectedCategory = categories.find(
    (item) => item.slug === category
  );

  if (!selectedCategory) {
    notFound();
  }

  const categoryProducts = products.filter((product) =>
    product.collections?.includes(category) && !product.soldOut
  );

  return (
    <main className="category-page">
      {selectedCategory.banner ? (
        <section
          className="category-banner"
          style={{
            backgroundImage: `url("${selectedCategory.banner}")`,
          }}
        >
          <div className="category-banner-overlay">
            <h1>{selectedCategory.title}</h1>
          </div>
        </section>
      ) : (
        <section className="category-heading-only">
          <h1>{selectedCategory.title}</h1>
        </section>
      )}

      {selectedCategory.description && (
        <div className="category-description">
          <p>{selectedCategory.description}</p>
        </div>
      )}

      <section className="category-products">
        <div className="category-products-toolbar">
          <p>{categoryProducts.length} products</p>
        </div>

        {categoryProducts.length > 0 ? (
          <div className="catalog-grid">
            {categoryProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        ) : null}
      </section>
    </main>
  );
}
