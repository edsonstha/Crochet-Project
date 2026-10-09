import type { Product } from "../data/Products";

type ProductCardProps = {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
};

export function ProductCard({
  product,
  onEdit,
  onDelete,
}: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-card-image">
        <img src={product.src || "/placeholder.png"} alt={product.name} />
      </div>

      <div className="product-card-body">
        <div className="product-card-heading">
          <h3>{product.name}</h3>
          <p className="product-price">Rs. {product.price}</p>
        </div>
        <p className="product-meta">
          <span className="product-chip">{product.category}</span>
          <span
            className={`product-chip ${product.available ? "stock" : "out"}`}
          >
            {product.available ? "In Stock" : "Out of Stock"}
          </span>
        </p>

        <div className="product-card-actions">
          <button
            type="button"
            onClick={() => onEdit(product)}
            className="admin-button"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => onDelete(product)}
            className="admin-button danger"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}
