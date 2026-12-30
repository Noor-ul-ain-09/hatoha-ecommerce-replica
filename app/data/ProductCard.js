import { formatPrice } from "./products";

const sharedHoverImage = "/images/tea-nugui-set-hover.jpg";

export default function ProductCard({ product }) {
  const hoverImage = product.hoverImage || sharedHoverImage;

  return (
    <a href={`/products/${product.id}`} className="catalog-card">
      <div className="catalog-image">
        {product.image ? (
          <>
            <img
              className="product-image-main"
              src={product.image}
              alt={product.name}
              loading="lazy"
            />
            <img
              className="product-image-hover"
              src={hoverImage}
              alt=""
              loading="lazy"
            />
          </>
        ) : (
          <div className="product-image-placeholder">
            {product.name}
          </div>
        )}

        {product.badge && (
          <span className="catalog-badge">{product.badge}</span>
        )}

        {product.soldOut && (
          <span className="catalog-badge sold-out-badge">
            Sold Out
          </span>
        )}
      </div>

      <div className="catalog-details">
        <h2>{product.name}</h2>

        <div className="catalog-prices">
          {product.originalPrice && (
            <span className="original-price">
              {formatPrice(product.originalPrice)}
            </span>
          )}

          <span className={product.originalPrice ? "sale-price" : ""}>
            {formatPrice(product.price)}
          </span>
        </div>
      </div>
    </a>
  );
}