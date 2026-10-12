import type { Product } from "../../data/Products";
import { ProductManager } from "./components/ProductManager";
import { CategoryManager } from "./components/CategoryManager";
import type {
  AdminCounts,
  CategoryManagerProps,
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
  categories?: string[];
  categoryManager: CategoryManagerProps;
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
  categories = [],
  categoryManager,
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
      <header className="admin-header mt-4 flex flex-wrap items-start justify-between gap-4 sm:mt-6">
        <div className="admin-heading">
          <span className="admin-eyebrow">Workspace / Admin</span>
          <h1 className="admin-page-title text-2xl font-bold sm:text-3xl">
            𝒮𝒽𝓇𝑒𝓈𝒽𝓉𝒶 CROCHET
          </h1>
          <p className="mt-1 text-xs text-gray-600 sm:text-sm">
            Admin workspace <span className="admin-dot">•</span>{" "}
            {email ?? "unknown"}
          </p>
        </div>

        <div className="admin-actions flex flex-wrap gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onImport}
            disabled={importing}
            className="rounded-xl border border-[#D4C7A9] bg-white px-3.5 py-2.5 text-xs font-bold text-[#2B1D1A] transition-colors hover:bg-[#A64B42]/10 disabled:opacity-60 sm:px-5 sm:py-3 sm:text-sm"
          >
            {importing ? "Importing..." : "Import Samples"}
          </button>
          <button
            type="button"
            onClick={onRefreshClaims}
            className="rounded-xl border border-[#D4C7A9] bg-white px-3.5 py-2.5 text-xs font-bold text-[#2B1D1A] transition-colors hover:bg-[#A64B42]/10 sm:px-5 sm:py-3 sm:text-sm"
          >
            Refresh Claims
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="rounded-xl bg-[#A64B42] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#8B3D35] sm:px-5 sm:py-3 sm:text-sm"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="admin-stats mt-5 grid gap-3 sm:grid-cols-3 sm:gap-4">
        <StatCard className="admin-stat-total" icon="✦" label="Total Products" value={counts.total} />
        <StatCard className="admin-stat-stock" icon="✓" label="In Stock" value={counts.inStock} />
        <StatCard className="admin-stat-out" icon="!" label="Out of Stock" value={counts.outOfStock} />
      </div>

      {notice && (
        <p
          role="status"
          className={`admin-message mt-4 rounded-xl border px-4 py-3 text-xs font-semibold sm:mt-5 sm:text-sm ${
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
          className="admin-message mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-800 sm:mt-5 sm:text-sm"
        >
          {error}
        </p>
      )}

      <CategoryManager {...categoryManager} />
      <ProductManager
        products={products}
        loading={loading}
        error={error}
        busyProductId={busyProductId}
        categories={categories}
        showForm={showForm}
        productForm={productForm}
        onToggleForm={onToggleForm}
        onEdit={onEdit}
        onToggleStock={onToggleStock}
        onDelete={onDelete}
      />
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
    <div className={`admin-stat ${className} rounded-xl bg-white p-4 shadow-xs sm:p-5`}>
      <div className="admin-stat-icon">{icon}</div>
      <div>
        <p className="admin-stat-label text-xs text-gray-500 sm:text-sm">{label}</p>
        <p className="admin-stat-value mt-1 text-2xl font-bold sm:mt-2 sm:text-3xl">{value}</p>
      </div>
    </div>
  );
}
