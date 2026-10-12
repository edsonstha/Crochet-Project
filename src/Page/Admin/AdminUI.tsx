import { useState, useMemo, useEffect } from "react";
import type { Product } from "../../data/Products";
import { ProductForm } from "./ProductForm";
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

const ITEMS_PER_PAGE = 10;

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
  // Admin search, filter, sort, and pagination state
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [stockFilter, setStockFilter] = useState<"all" | "in-stock" | "out-of-stock">("all");
  const [sortBy, setSortBy] = useState<"newest" | "name-asc" | "price-asc" | "price-desc">("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  function handleSearchChange(value: string) {
    setSearchTerm(value);
    setCurrentPage(1);
  }

  function handleCategoryChange(value: string) {
    setSelectedCategory(value);
    setCurrentPage(1);
  }

  function handleStockChange(value: "all" | "in-stock" | "out-of-stock") {
    setStockFilter(value);
    setCurrentPage(1);
  }

  function handleSortChange(value: "newest" | "name-asc" | "price-asc" | "price-desc") {
    setSortBy(value);
    setCurrentPage(1);
  }

  // Available categories with 'All'
  const filterCategories = useMemo(() => {
    return ["All", ...categories.filter((c) => c !== "All")];
  }, [categories]);

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    return products
      .filter((product) => {
        // Category filter
        if (selectedCategory !== "All" && product.category !== selectedCategory) {
          return false;
        }

        // Stock filter
        if (stockFilter === "in-stock" && !product.available) return false;
        if (stockFilter === "out-of-stock" && product.available) return false;

        // Search match (name, description, category, keywords)
        if (term) {
          const matchName = product.name.toLowerCase().includes(term);
          const matchDesc = product.description.toLowerCase().includes(term);
          const matchCat = product.category.toLowerCase().includes(term);
          const matchKeyword = product.keyword?.some((k) => k.toLowerCase().includes(term));
          if (!matchName && !matchDesc && !matchCat && !matchKeyword) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        const priceA = Number(a.price) || 0;
        const priceB = Number(b.price) || 0;

        switch (sortBy) {
          case "name-asc":
            return a.name.localeCompare(b.name);
          case "price-asc":
            return priceA - priceB;
          case "price-desc":
            return priceB - priceA;
          case "newest":
          default:
            return 0; // Natural Firestore order
        }
      });
  }, [products, searchTerm, selectedCategory, stockFilter, sortBy]);

  // Pagination calculation
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const currentSafePage = Math.min(currentPage, totalPages);
  const startIndex = (currentSafePage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = useMemo(() => {
    return filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredProducts, startIndex]);

  const hasActiveFilters = searchTerm !== "" || selectedCategory !== "All" || stockFilter !== "all" || sortBy !== "newest";

  useEffect(() => {
    if (selectedCategory !== "All" && !filterCategories.includes(selectedCategory)) {
      setSelectedCategory("All");
      setCurrentPage(1);
    }
  }, [filterCategories, selectedCategory]);

  function resetAllFilters() {
    setSearchTerm("");
    setSelectedCategory("All");
    setStockFilter("all");
    setSortBy("newest");
    setCurrentPage(1);
  }

  return (
    <>
      <header className="admin-header mt-4 sm:mt-6 flex flex-wrap items-start justify-between gap-4">
        <div className="admin-heading">
          <span className="admin-eyebrow">Workspace / Admin</span>
          <h1 className="admin-page-title text-2xl font-bold sm:text-3xl">
            𝒮𝒽𝓇𝑒𝓈𝓉𝒽𝒶 CROCHET
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-gray-600">
            Admin workspace <span className="admin-dot">•</span>{" "}
            {email ?? "unknown"}
          </p>
        </div>

        <div className="admin-actions flex flex-wrap gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onImport}
            disabled={importing}
            className="rounded-xl border border-[#D4C7A9] bg-white px-3.5 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-bold text-[#2B1D1A] transition-colors hover:bg-[#A64B42]/10 disabled:opacity-60"
          >
            {importing ? "Importing..." : "Import Samples"}
          </button>
          <button
            type="button"
            onClick={onRefreshClaims}
            className="rounded-xl border border-[#D4C7A9] bg-white px-3.5 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-bold text-[#2B1D1A] transition-colors hover:bg-[#A64B42]/10"
          >
            Refresh Claims
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="rounded-xl bg-[#A64B42] px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-bold text-white transition-colors hover:bg-[#8B3D35]"
          >
            Logout
          </button>
        </div>
      </header>

      {/* DASHBOARD SUMMARY STATS */}
      <div className="admin-stats mt-5 grid gap-3 sm:gap-4 sm:grid-cols-3">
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
          className={`admin-message mt-4 sm:mt-5 rounded-xl border px-4 py-3 text-xs sm:text-sm font-semibold ${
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
          className="admin-message mt-4 sm:mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm font-semibold text-red-800"
        >
          {error}
        </p>
      )}

      <CategoryManager {...categoryManager} />

      {showForm && <ProductForm {...productForm} />}

      {!showForm && (
        <section className="admin-products mt-8 sm:mt-10">
          {/* TOOLBAR: TITLE & ADD PRODUCT BUTTON */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
            <div>
              <span className="admin-eyebrow">Catalogue Management</span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#2B1D1A]">
                Products ({filteredProducts.length}
                {filteredProducts.length !== products.length && ` of ${products.length}`})
              </h2>
            </div>

            <button
              type="button"
              onClick={onToggleForm}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#A64B42] px-5 py-3 font-bold text-white shadow-md hover:bg-[#8B3D35] active:scale-[0.98] transition-all text-sm sm:text-base cursor-pointer shrink-0"
            >
              <span className="text-lg leading-none">+</span> Add Product
            </button>
          </div>

          {/* SEARCH & FILTERS BAR */}
          <div className="rounded-2xl border border-[#D4C7A9] bg-card p-3 sm:p-4 shadow-xs mb-5">
            {/* Top row: Search input + Mobile Filter Button */}
            <div className="flex gap-2 sm:gap-3 items-center">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search by name, description, category, or keyword..."
                  className="w-full rounded-xl border border-[#D4C7A9] bg-white px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm text-[#2B1D1A] placeholder-[#8A7A70] outline-none transition-colors focus:border-[#A64B42]"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => handleSearchChange("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#8A7A70] hover:text-[#A64B42]"
                    aria-label="Clear search"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Mobile Filter Sheet Toggle Button */}
              <button
                type="button"
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden inline-flex items-center gap-1.5 rounded-xl border border-[#D4C7A9] bg-white px-3 py-2 text-xs font-bold text-[#2B1D1A] hover:bg-[#FAF7F2] shrink-0"
              >
                <span>Filter &amp; Sort</span>
                {hasActiveFilters && (
                  <span className="h-2 w-2 rounded-full bg-[#A64B42]" />
                )}
              </button>
            </div>

            {/* Desktop Filter Row (Hidden on mobile) */}
            <div className="hidden lg:flex flex-wrap items-center gap-3 mt-3 pt-3 border-t border-[#D4C7A9]/40 text-xs">
              {/* Category Select */}
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-[#6E5C50]">Category:</span>
                <select
                  value={selectedCategory}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  className="rounded-lg border border-[#D4C7A9] bg-white px-2.5 py-1.5 text-xs text-[#2B1D1A] outline-none focus:border-[#A64B42] cursor-pointer"
                >
                  {filterCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Stock Filter Select */}
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-[#6E5C50]">Stock:</span>
                <select
                  value={stockFilter}
                  onChange={(e) => handleStockChange(e.target.value as "all" | "in-stock" | "out-of-stock")}
                  className="rounded-lg border border-[#D4C7A9] bg-white px-2.5 py-1.5 text-xs text-[#2B1D1A] outline-none focus:border-[#A64B42] cursor-pointer"
                >
                  <option value="all">All Items</option>
                  <option value="in-stock">In Stock</option>
                  <option value="out-of-stock">Out of Stock</option>
                </select>
              </div>

              {/* Sort Order Select */}
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-[#6E5C50]">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => handleSortChange(e.target.value as "newest" | "name-asc" | "price-asc" | "price-desc")}
                  className="rounded-lg border border-[#D4C7A9] bg-white px-2.5 py-1.5 text-xs text-[#2B1D1A] outline-none focus:border-[#A64B42] cursor-pointer"
                >
                  <option value="newest">Default Order</option>
                  <option value="name-asc">Name (A–Z)</option>
                  <option value="price-asc">Price (Low to High)</option>
                  <option value="price-desc">Price (High to Low)</option>
                </select>
              </div>

              {/* Reset Filters */}
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="ml-auto font-bold text-[#A64B42] hover:underline"
                >
                  Reset Filters
                </button>
              )}
            </div>
          </div>

          {/* MOBILE BOTTOM SHEET FOR FILTERS */}
          {mobileFilterOpen && (
            <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 backdrop-blur-xs lg:hidden">
              <div
                className="w-full max-h-[85vh] overflow-y-auto rounded-t-3xl bg-card border-t border-[#D4C7A9] p-5 shadow-2xl animate-in slide-in-from-bottom"
                style={{ paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))" }}
              >
                <div className="flex items-center justify-between pb-3 border-b border-[#D4C7A9]/60">
                  <h3 className="font-lora text-lg font-bold text-[#2B1D1A]">Filter &amp; Sort</h3>
                  <button
                    type="button"
                    onClick={() => setMobileFilterOpen(false)}
                    className="p-1 text-lg font-bold text-[#6E5C50] hover:text-[#A64B42]"
                    aria-label="Close filters"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-4 py-4">
                  {/* Category Selection */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#6E5C50] mb-1.5">
                      Category
                    </label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => handleCategoryChange(e.target.value)}
                      className="w-full rounded-xl border border-[#D4C7A9] bg-white p-3 text-sm text-[#2B1D1A]"
                    >
                      {filterCategories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Stock Availability */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#6E5C50] mb-1.5">
                      Availability
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(["all", "in-stock", "out-of-stock"] as const).map((status) => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => handleStockChange(status)}
                          className={`rounded-xl py-2 px-1 text-xs font-bold border transition-colors ${
                            stockFilter === status
                              ? "bg-[#A64B42] text-white border-[#A64B42]"
                              : "bg-white text-[#2B1D1A] border-[#D4C7A9]"
                          }`}
                        >
                          {status === "all" ? "All" : status === "in-stock" ? "In Stock" : "Out of Stock"}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Sorting Order */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#6E5C50] mb-1.5">
                      Sort By
                    </label>
                    <select
                      value={sortBy}
                      onChange={(e) => handleSortChange(e.target.value as "newest" | "name-asc" | "price-asc" | "price-desc")}
                      className="w-full rounded-xl border border-[#D4C7A9] bg-white p-3 text-sm text-[#2B1D1A]"
                    >
                      <option value="newest">Default Order</option>
                      <option value="name-asc">Name (A–Z)</option>
                      <option value="price-asc">Price (Low to High)</option>
                      <option value="price-desc">Price (High to Low)</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-2 pt-2 border-t border-[#D4C7A9]/60">
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="flex-1 rounded-xl border border-[#D4C7A9] bg-white py-3 text-xs font-bold text-[#2B1D1A]"
                  >
                    Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setMobileFilterOpen(false)}
                    className="flex-1 rounded-xl bg-[#A64B42] py-3 text-xs font-bold text-white shadow-sm"
                  >
                    Apply ({filteredProducts.length})
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* LOADING & EMPTY STATES */}
          {loading && (
            <div className="rounded-2xl border border-[#D4C7A9] bg-white p-8 text-center text-sm text-[#6E5C50]">
              Loading catalogue products...
            </div>
          )}

          {!loading && !error && filteredProducts.length === 0 && (
            <div className="rounded-2xl border border-[#D4C7A9] bg-card p-8 text-center shadow-xs">
              <p className="font-lora text-lg font-bold text-[#2B1D1A]">
                {products.length === 0 ? "No products in Firestore yet." : "No matching products found."}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#6E5C50]">
                {products.length === 0
                  ? "Use “Add Product” to create your first item, or “Import Samples” to seed from default catalogue."
                  : "Try loosening your search terms or clearing the active filters."}
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-4 rounded-xl bg-[#A64B42] px-4 py-2 text-xs font-bold text-white"
                >
                  Clear Filters
                </button>
              )}
            </div>
          )}

          {/* DESKTOP COMPACT TABLE VIEW (Shown on lg: >= 1024px) */}
          {!loading && filteredProducts.length > 0 && (
            <div className="hidden lg:block overflow-x-auto rounded-2xl border border-[#D4C7A9] bg-white shadow-xs">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#D4C7A9] bg-[#F7F1EB] text-xs font-bold uppercase tracking-wider text-[#6E5C50]">
                    <th className="py-3 px-4 w-16 text-center">Item</th>
                    <th className="py-3 px-4">Name &amp; Description</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Price</th>
                    <th className="py-3 px-4">Stock Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EADFD5]">
                  {paginatedProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-[#FAF7F2] transition-colors">
                      <td className="py-2.5 px-4 text-center">
                        {product.src ? (
                          <img
                            src={product.src}
                            alt={product.name}
                            className="h-12 w-12 rounded-lg object-cover border border-[#D4C7A9] mx-auto bg-[#F1ECE5]"
                          />
                        ) : (
                          <div className="h-12 w-12 rounded-lg border border-[#D4C7A9] bg-[#F1ECE5] flex items-center justify-center text-[10px] text-[#8A7A70] mx-auto">
                            No img
                          </div>
                        )}
                      </td>
                      <td className="py-2.5 px-4 max-w-xs">
                        <p className="font-bold text-[#2B1D1A] truncate">{product.name}</p>
                        <p className="text-xs text-[#6E5C50] line-clamp-1 mt-0.5">{product.description}</p>
                      </td>
                      <td className="py-2.5 px-4">
                        <span className="inline-block rounded-full bg-[#FAF7F2] border border-[#D4C7A9] px-2.5 py-0.5 text-xs font-semibold text-[#6E5C50]">
                          {product.category}
                        </span>
                      </td>
                      <td className="py-2.5 px-4 font-bold font-lora text-[#A64B42]">
                        Rs. {product.price}
                      </td>
                      <td className="py-2.5 px-4">
                        <button
                          type="button"
                          disabled={busyProductId === product.id}
                          onClick={() => onToggleStock(product)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                            product.available
                              ? "bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
                              : "bg-red-50 text-red-700 border-red-200 hover:bg-red-100"
                          } disabled:opacity-60`}
                          title="Click to toggle stock status"
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              product.available ? "bg-green-500" : "bg-red-500"
                            }`}
                          />
                          {product.available ? "In Stock" : "Out of Stock"}
                        </button>
                      </td>
                      <td className="py-2.5 px-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onEdit(product)}
                            className="rounded-lg bg-[#A64B42] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#8B3D35] transition-colors"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            disabled={busyProductId === product.id}
                            onClick={() => onDelete(product)}
                            className="rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50 transition-colors disabled:opacity-60"
                          >
                            {busyProductId === product.id ? "..." : "Delete"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* MOBILE & TABLET CARD GRID VIEW (Shown on < 1024px) */}
          {!loading && filteredProducts.length > 0 && (
            <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:hidden gap-3 sm:gap-4">
              {paginatedProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#D4C7A9] bg-white p-3 shadow-xs hover:shadow-md transition-shadow"
                >
                  <div>
                    {/* Card Image with Stock Badge */}
                    <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl bg-[#F1ECE5] border border-[#D4C7A9]/40 mb-2.5">
                      {product.src ? (
                        <img
                          src={product.src}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs text-[#8A7A70]">
                          No image
                        </div>
                      )}

                      <span
                        className={`absolute top-2 right-2 rounded-full px-2 py-0.5 text-[10px] font-bold shadow-xs backdrop-blur-xs ${
                          product.available
                            ? "bg-green-100/90 text-green-800 border border-green-200"
                            : "bg-red-100/90 text-red-800 border border-red-200"
                        }`}
                      >
                        {product.available ? "In Stock" : "Out of Stock"}
                      </span>

                      <span className="absolute bottom-2 left-2 max-w-[calc(100%-1rem)] truncate rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-[#A64B42] shadow-xs">
                        {product.category}
                      </span>
                    </div>

                    {/* Card Content */}
                    <h3 className="font-bold text-xs sm:text-sm text-[#2B1D1A] line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="font-lora font-bold text-xs sm:text-sm text-[#A64B42] mt-0.5">
                      Rs. {product.price}
                    </p>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-3 pt-2.5 border-t border-[#EADFD5] flex flex-col gap-1.5">
                    <button
                      type="button"
                      disabled={busyProductId === product.id}
                      onClick={() => onToggleStock(product)}
                      className="w-full rounded-lg border border-[#D4C7A9] bg-white py-1.5 text-[11px] font-bold text-[#2B1D1A] hover:bg-[#FAF7F2] transition-colors disabled:opacity-60"
                    >
                      {product.available ? "Mark Out of Stock" : "Mark In Stock"}
                    </button>

                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => onEdit(product)}
                        className="flex-1 rounded-lg bg-[#A64B42] py-1.5 text-xs font-bold text-white hover:bg-[#8B3D35] transition-colors text-center"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        disabled={busyProductId === product.id}
                        onClick={() => onDelete(product)}
                        className="flex-1 rounded-lg border border-red-200 bg-white py-1.5 text-xs font-bold text-red-600 hover:bg-red-50 transition-colors text-center disabled:opacity-60"
                      >
                        {busyProductId === product.id ? "..." : "Delete"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* PAGINATION CONTROLS */}
          {!loading && filteredProducts.length > 0 && (
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl border border-[#D4C7A9] bg-card p-3 sm:p-4 text-xs">
              <span className="text-[#6E5C50] font-medium text-center sm:text-left">
                Showing <strong className="text-[#2B1D1A]">{startIndex + 1}</strong> to{" "}
                <strong className="text-[#2B1D1A]">
                  {Math.min(startIndex + ITEMS_PER_PAGE, filteredProducts.length)}
                </strong>{" "}
                of <strong className="text-[#2B1D1A]">{filteredProducts.length}</strong> items
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={currentSafePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="rounded-lg border border-[#D4C7A9] bg-white px-3 py-1.5 font-bold text-[#2B1D1A] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#FAF7F2]"
                >
                  ← Prev
                </button>

                <span className="px-2 font-bold text-[#2B1D1A]">
                  Page {currentSafePage} of {totalPages}
                </span>

                <button
                  type="button"
                  disabled={currentSafePage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="rounded-lg border border-[#D4C7A9] bg-white px-3 py-1.5 font-bold text-[#2B1D1A] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#FAF7F2]"
                >
                  Next →
                </button>
              </div>
            </div>
          )}
        </section>
      )}
    </>
  );
}

function CategoryManager({
  categories,
  products,
  loading,
  saving,
  error,
  onCreate,
  onRename,
  onDelete,
}: CategoryManagerProps) {
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState("");
  const [replacementById, setReplacementById] = useState<Record<string, string>>({});
  const [actionError, setActionError] = useState("");

  const productCount = (name: string) =>
    products.filter((product) => product.category === name).length;

  async function submitNewCategory(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setActionError("");
    await onCreate(newName);
    setNewName("");
  }

  async function submitRename(category: CategoryManagerProps["categories"][number]) {
    setActionError("");
    await onRename(category, editingName);
    setEditingId(null);
    setEditingName("");
  }

  async function confirmDelete(category: CategoryManagerProps["categories"][number]) {
    const count = productCount(category.name);
    const replacement = replacementById[category.id];

    if (count > 0 && !replacement) {
      setActionError("Choose a replacement category before deleting a category with products.");
      return;
    }

    setActionError("");
    const message =
      count > 0
        ? `Move ${count} product${count === 1 ? "" : "s"} to "${replacement}" and delete "${category.name}"?`
        : `Delete "${category.name}"?`;

    if (window.confirm(message)) {
      await onDelete(category, replacement);
      setReplacementById((current) => {
        const next = { ...current };
        delete next[category.id];
        return next;
      });
    }
  }

  return (
    <section className="mt-6 rounded-2xl border border-[#D4C7A9] bg-white p-4 shadow-xs sm:p-5">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="admin-eyebrow">Catalogue Settings</span>
          <h2 className="text-xl font-bold text-[#2B1D1A]">Manage Categories</h2>
          <p className="mt-1 text-xs text-[#6E5C50] sm:text-sm">
            Add, rename, or safely reassign products before deleting a category.
          </p>
        </div>
        {loading && <span className="text-xs text-[#6E5C50]">Loading categories...</span>}
      </div>

      <form onSubmit={submitNewCategory} className="mt-4 flex flex-col gap-2 sm:flex-row">
        <label className="sr-only" htmlFor="new-category-name">New category name</label>
        <input
          id="new-category-name"
          value={newName}
          onChange={(event) => setNewName(event.target.value)}
          placeholder="New category name"
          disabled={saving || loading}
          className="min-h-11 min-w-0 flex-1 rounded-xl border border-[#D4C7A9] px-3 text-sm outline-none focus:border-[#A64B42] focus:ring-2 focus:ring-[#A64B42]/20 disabled:bg-[#F7F1EB]"
        />
        <button
          type="submit"
          disabled={saving || loading || !newName.trim()}
          className="min-h-11 rounded-xl bg-[#A64B42] px-5 text-sm font-bold text-white disabled:opacity-50"
        >
          {saving ? "Saving..." : "Add Category"}
        </button>
      </form>

      {(error || actionError) && (
        <p role="alert" className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
          {error || actionError}
        </p>
      )}

      {!loading && categories.length === 0 && (
        <p className="mt-4 text-sm text-[#6E5C50]">No categories found.</p>
      )}

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {categories.map((category) => {
          const count = productCount(category.name);
          const isEditing = editingId === category.id;
          const replacementOptions = categories.filter((item) => item.id !== category.id);
          const replacement = replacementById[category.id] ?? "";

          return (
            <div key={category.id} className="rounded-xl border border-[#EADFD5] bg-[#FAF7F2] p-3">
              {isEditing ? (
                <div className="flex flex-col gap-2">
                  <label className="sr-only" htmlFor={`edit-category-${category.id}`}>Category name</label>
                  <input
                    id={`edit-category-${category.id}`}
                    value={editingName}
                    onChange={(event) => setEditingName(event.target.value)}
                    disabled={saving}
                    className="min-h-10 rounded-lg border border-[#D4C7A9] bg-white px-3 text-sm outline-none focus:border-[#A64B42]"
                  />
                  <div className="flex gap-2">
                    <button type="button" disabled={saving || !editingName.trim()} onClick={() => void submitRename(category)} className="rounded-lg bg-[#A64B42] px-3 py-2 text-xs font-bold text-white disabled:opacity-50">Save</button>
                    <button type="button" disabled={saving} onClick={() => setEditingId(null)} className="rounded-lg border border-[#D4C7A9] bg-white px-3 py-2 text-xs font-bold text-[#2B1D1A]">Cancel</button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate font-bold text-[#2B1D1A]">{category.name}</p>
                    <p className="text-xs text-[#6E5C50]">{count} product{count === 1 ? "" : "s"}</p>
                  </div>
                  <div className="flex shrink-0 gap-1.5">
                    <button type="button" disabled={saving} onClick={() => { setEditingId(category.id); setEditingName(category.name); }} className="rounded-lg border border-[#D4C7A9] bg-white px-2.5 py-2 text-xs font-bold text-[#2B1D1A]">Edit</button>
                    <button type="button" disabled={saving || (count > 0 && replacementOptions.length === 0)} onClick={() => void confirmDelete(category)} className="rounded-lg bg-red-600 px-2.5 py-2 text-xs font-bold text-white disabled:opacity-50">Delete</button>
                  </div>
                </div>
              )}

              {!isEditing && count > 0 && replacementOptions.length > 0 && (
                <label className="mt-2 flex items-center gap-2 text-xs text-[#6E5C50]">
                  <span>Move products to</span>
                  <select
                    value={replacement}
                    onChange={(event) => setReplacementById((current) => ({ ...current, [category.id]: event.target.value }))}
                    className="min-w-0 flex-1 rounded-lg border border-[#D4C7A9] bg-white px-2 py-1.5 text-xs"
                  >
                    <option value="">Choose category...</option>
                    {replacementOptions.map((option) => <option key={option.id} value={option.name}>{option.name}</option>)}
                  </select>
                </label>
              )}
            </div>
          );
        })}
      </div>
    </section>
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
    <div className={`admin-stat ${className} rounded-xl bg-white p-4 sm:p-5 shadow-xs`}>
      <div className="admin-stat-icon">{icon}</div>
      <div>
        <p className="admin-stat-label text-xs sm:text-sm text-gray-500">{label}</p>
        <p className="admin-stat-value mt-1 sm:mt-2 text-2xl sm:text-3xl font-bold">{value}</p>
      </div>
    </div>
  );
}
