import type { Product } from "../../data/Products";
import { ProductForm } from "./ProductForm";
import type {
  AdminCounts,
  Notice,
  ProductFormProps,
} from "./adminTypes";

type AdminUIProps = {
  email?: string;
  importing: boolean;
  showForm: boolean;
  counts: AdminCounts;
  notice: Notice;
  error: string;
  products: Product[];
  loading: boolean;
  busyProductId: string | null;
  productForm: ProductFormProps;
  onImport: () => void;
  onRefreshClaims: () => void;
  onLogout: () => void;
  onToggleForm: () => void;
  onEdit: (product: Product) => void;
  onToggleStock: (product: Product) => void;
  onDelete: (product: Product) => void;
};

export function AdminUI({
  email,
  importing,
  showForm,
  counts,
  notice,
  error,
  products,
  loading,
  busyProductId,
  productForm,
  onImport,
  onRefreshClaims,
  onLogout,
  onToggleForm,
  onEdit,
  onToggleStock,
  onDelete,
}: AdminUIProps) {
  return (
    <>
      <header className="admin-header mt-6 flex flex-wrap items-start justify-between gap-4">
        <div className="admin-heading">
          <span className="admin-eyebrow">Workspace / Admin</span>
          <h1 className="admin-page-title text-2xl font-bold sm:text-3xl">
            𝒮𝒽𝓇𝑒𝓈𝒽𝒶 CROCHET
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Admin workspace <span className="admin-dot">•</span>{" "}
            {email ?? "unknown"}
          </p>
        </div>

        <div className="admin-actions flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onImport}
            disabled={importing}
            className="rounded-xl border border-[#D4C7A9] bg-white px-5 py-3 text-sm font-bold text-[#2B1D1A] transition-colors hover:bg-[#A64B42]/10 disabled:opacity-60"
          >
            {importing ? "Importing..." : "Import Sample Products"}
          </button>
          <button
            type="button"
            onClick={onRefreshClaims}
            className="rounded-xl border border-[#D4C7A9] bg-white px-5 py-3 text-sm font-bold text-[#2B1D1A] transition-colors hover:bg-[#A64B42]/10"
          >
            Refresh Admin Status
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="rounded-xl bg-[#A64B42] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#8B3D35]"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="admin-toolbar mt-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="admin-eyebrow">Overview</span>
          <h2 className="text-xl font-bold sm:text-2xl">Product Dashboard</h2>
          <p className="mt-1 max-w-2xl text-sm text-gray-600">
            Keep your catalogue fresh, update availability, and manage every
            handmade item from one place.
          </p>
        </div>
        <button
          type="button"
          onClick={onToggleForm}
          className="rounded-xl bg-[#A64B42] px-5 py-3 font-bold text-white transition-colors hover:bg-[#8B3D35]"
        >
          {showForm ? "Cancel" : "+ Add Product"}
        </button>
      </div>

      <div className="admin-stats mt-5 grid gap-4 sm:grid-cols-3">
        <StatCard
          className="admin-stat-total"
          icon="✦"
          label="Total Products"
          value={counts.total}
        />
        <StatCard
          className="admin-stat-stock"
          icon="✓"
          label="In Stock"
          value={counts.inStock}
        />
        <StatCard
          className="admin-stat-out"
          icon="!"
          label="Out of Stock"
          value={counts.outOfStock}
        />
      </div>

      {notice && (
        <p
          role="status"
          className={`admin-message mt-5 rounded-xl border px-4 py-3 text-sm font-semibold ${
            notice.type === "success"
              ? "border-green-200 bg-green-50 text-green-800"
              : "border-red-200 bg-red-50 text-red-800"
          }`}
        >
          {notice.text}
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="admin-message mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800"
        >
          {error}
        </p>
      )}

      {showForm && <ProductForm {...productForm} />}

      {!showForm && (
        <section className="admin-products mt-10">
          <div className="admin-section-heading">
            <div>
              <span className="admin-eyebrow">Inventory</span>
              <h2 className="text-2xl font-bold">Manage Products</h2>
              <p className="mt-1 text-sm text-gray-600">
                Select an item to edit its details or update its stock status.
              </p>
            </div>
            <span className="admin-count">
              {counts.total} {counts.total === 1 ? "item" : "items"}
            </span>
          </div>

          {loading && <p className="mt-4">Loading products...</p>}

          {!loading && !error && products.length === 0 && (
            <div className="mt-4 rounded-xl border border-[#E5D8CC] bg-white p-5">
              <p className="font-semibold">No products in Firestore yet.</p>
              <p className="mt-1 text-sm text-gray-600">
                Use “Add Product” for your first item, or “Import Sample
                Products” to copy the products from{" "}
                <code>src/data/Products.ts</code>.
              </p>
            </div>
          )}

          <div className="admin-product-grid mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <div
                key={product.id}
                className="admin-product-card rounded-xl border border-[#E5D8CC] bg-white p-4 shadow-sm"
              >
                {product.src ? (
                  <img
                    src={product.src}
                    alt={product.name}
                    className="admin-product-image mb-3 h-40 w-full rounded-lg bg-[#F1ECE5] object-cover"
                  />
                ) : (
                  <div className="admin-product-image mb-3 flex h-40 w-full items-center justify-center rounded-lg bg-[#F1ECE5] text-sm text-[#8A7A70]">
                    No image
                  </div>
                )}

                <div className="admin-product-info">
                  <h3 className="font-bold">{product.name}</h3>
                  <div className="admin-product-meta">
                    <p className="admin-product-price mt-1">
                      Rs. {product.price}
                    </p>
                    <span className="admin-category">{product.category}</span>
                  </div>
                  <p
                    className={`admin-stock text-sm ${
                      product.available
                        ? "is-available"
                        : "is-unavailable"
                    }`}
                  >
                    {product.available ? "In Stock" : "Out of Stock"}
                  </p>
                </div>

                <div className="admin-product-actions mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onEdit(product)}
                    className="rounded-lg bg-[#A64B42] px-4 py-2 text-sm font-semibold text-white"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    disabled={busyProductId === product.id}
                    onClick={() => onToggleStock(product)}
                    className="rounded-lg border border-[#D4C7A9] bg-white px-4 py-2 text-sm font-semibold text-[#2B1D1A] disabled:opacity-60"
                  >
                    {product.available
                      ? "Mark Out of Stock"
                      : "Mark In Stock"}
                  </button>
                  <button
                    type="button"
                    disabled={busyProductId === product.id}
                    onClick={() => onDelete(product)}
                    className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
                  >
                    {busyProductId === product.id ? "Working..." : "Delete"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

function StatCard({
  className,
  icon,
  label,
  value,
}: {
  className: string;
  icon: string;
  label: string;
  value: number;
}) {
  return (
    <div className={`admin-stat ${className} rounded-xl bg-white p-5 shadow-sm`}>
      <div className="admin-stat-icon">{icon}</div>
      <div>
        <p className="admin-stat-label text-sm text-gray-500">{label}</p>
        <p className="admin-stat-value mt-2 text-3xl font-bold">{value}</p>
      </div>
    </div>
  );
}
