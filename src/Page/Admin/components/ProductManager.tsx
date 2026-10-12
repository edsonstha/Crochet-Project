import { useMemo, useRef, useState, useEffect } from "react";
import type { Product } from "../../../data/Products";
import { ProductForm } from "../ProductForm";
import type { ProductFormProps } from "../adminTypes";

const ITEMS_PER_PAGE = 10;

type ProductManagerProps = {
  products: Product[];
  loading: boolean;
  error: string;
  busyProductId: string | null;
  categories: string[];
  showForm: boolean;
  productForm: ProductFormProps;
  onToggleForm: () => void;
  onEdit: (product: Product) => void;
  onToggleStock: (product: Product) => void;
  onDelete: (product: Product) => void;
};

export function ProductManager({
  products,
  loading,
  error,
  busyProductId,
  categories,
  onToggleForm,
  showForm,
  productForm,
  onEdit,
  onToggleStock,
  onDelete,
}: ProductManagerProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [stockFilter, setStockFilter] = useState<
    "all" | "in-stock" | "out-of-stock"
  >("all");
  const [sortBy, setSortBy] = useState<
    "newest" | "name-asc" | "price-asc" | "price-desc"
  >("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"list" | "grid" | "large">("list");
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(min-width: 1024px)").matches
      : false,
  );
  const desktopViewMode = useRef<"list" | "grid" | "large">("list");

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    function handleViewportChange(event: MediaQueryListEvent) {
      setIsDesktop(event.matches);
      setViewMode(
        event.matches
          ? desktopViewMode.current
          : (currentView) => (currentView === "large" ? "grid" : currentView),
      );
    }
    setIsDesktop(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleViewportChange);
    return () => mediaQuery.removeEventListener("change", handleViewportChange);
  }, []);

  function handleViewModeChange(nextView: "list" | "grid" | "large") {
    if (isDesktop) desktopViewMode.current = nextView;
    setViewMode(nextView);
  }

  const filterCategories = useMemo(
    () => ["All", ...categories.filter((c) => c !== "All")],
    [categories],
  );

  const filteredProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return products
      .filter((product) => {
        if (selectedCategory !== "All" && product.category !== selectedCategory) return false;
        if (stockFilter === "in-stock" && !product.available) return false;
        if (stockFilter === "out-of-stock" && product.available) return false;
        if (term) {
          const matchName = product.name.toLowerCase().includes(term);
          const matchDesc = product.description.toLowerCase().includes(term);
          const matchCat = product.category.toLowerCase().includes(term);
          const matchKeyword = product.keyword?.some((k) => k.toLowerCase().includes(term));
          if (!matchName && !matchDesc && !matchCat && !matchKeyword) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const priceA = Number(a.price) || 0;
        const priceB = Number(b.price) || 0;
        switch (sortBy) {
          case "name-asc": return a.name.localeCompare(b.name);
          case "price-asc": return priceA - priceB;
          case "price-desc": return priceB - priceA;
          default: return 0;
        }
      });
  }, [products, searchTerm, selectedCategory, stockFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const currentSafePage = Math.min(currentPage, totalPages);
  const startIndex = (currentSafePage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = useMemo(
    () => filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE),
    [filteredProducts, startIndex],
  );

  const hasActiveFilters =
    searchTerm !== "" || selectedCategory !== "All" || stockFilter !== "all" || sortBy !== "newest";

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

  if (showForm) return <ProductForm {...productForm} />;

  return (
    <section className="admin-products mt-8 sm:mt-10">
      {/* TOOLBAR */}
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
        <div className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-3">
          <div className="relative min-w-0 flex-1">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              placeholder="Search products..."
              className="w-full rounded-xl border border-[#D4C7A9] bg-white px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm text-[#2B1D1A] placeholder-[#8A7A70] outline-none transition-colors focus:border-[#A64B42]"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => { setSearchTerm(""); setCurrentPage(1); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#8A7A70] hover:text-[#A64B42]"
                aria-label="Clear search"
              >✕</button>
            )}
          </div>

          <div className="inline-flex shrink-0 items-center gap-0.5 rounded-xl border border-[#D4C7A9] bg-white p-1" role="group" aria-label="Product view">
            {(["list", "grid", "large"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => handleViewModeChange(mode)}
                aria-label={`${mode} view`}
                aria-pressed={viewMode === mode}
                title={`${mode} view`}
                className={`${mode === "large" ? "hidden lg:flex" : "flex"} h-8 w-8 items-center justify-center rounded-lg transition-colors ${viewMode === mode ? "bg-[#A64B42] text-white" : "text-[#6E5C50] hover:bg-[#FAF7F2]"}`}
              >
                {mode === "list" && (
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M9 6h11M9 12h11M9 18h11" /><path d="M4 6h.01M4 12h.01M4 18h.01" />
                  </svg>
                )}
                {mode === "grid" && (
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                    <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
                  </svg>
                )}
                {mode === "large" && (
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="16" rx="2" /><path d="M9 4v16M12 9h6M12 13h6M12 17h4" />
                  </svg>
                )}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#D4C7A9] bg-white px-2.5 sm:px-3 py-2 text-xs font-bold text-[#2B1D1A] hover:bg-[#FAF7F2]"
          >
            Filter &amp; Sort
            {hasActiveFilters && <span className="h-2 w-2 rounded-full bg-[#A64B42]" />}
          </button>
        </div>

        {/* Desktop Filter Row */}
        <div className="hidden lg:flex flex-wrap items-center gap-3 mt-3 pt-3 border-t border-[#D4C7A9]/40 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-[#6E5C50]">Category:</span>
            <select
              value={selectedCategory}
              onChange={(e) => { setSelectedCategory(e.target.value); setCurrentPage(1); }}
              className="rounded-lg border border-[#D4C7A9] bg-white px-2.5 py-1.5 text-xs text-[#2B1D1A] outline-none focus:border-[#A64B42] cursor-pointer"
            >
              {filterCategories.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-[#6E5C50]">Stock:</span>
            <select
              value={stockFilter}
              onChange={(e) => { setStockFilter(e.target.value as "all" | "in-stock" | "out-of-stock"); setCurrentPage(1); }}
              className="rounded-lg border border-[#D4C7A9] bg-white px-2.5 py-1.5 text-xs text-[#2B1D1A] outline-none focus:border-[#A64B42] cursor-pointer"
            >
              <option value="all">All Items</option>
              <option value="in-stock">In Stock</option>
              <option value="out-of-stock">Out of Stock</option>
            </select>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-[#6E5C50]">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => { setSortBy(e.target.value as "newest" | "name-asc" | "price-asc" | "price-desc"); setCurrentPage(1); }}
              className="rounded-lg border border-[#D4C7A9] bg-white px-2.5 py-1.5 text-xs text-[#2B1D1A] outline-none focus:border-[#A64B42] cursor-pointer"
            >
              <option value="newest">Default Order</option>
              <option value="name-asc">Name (A–Z)</option>
              <option value="price-asc">Price (Low to High)</option>
              <option value="price-desc">Price (High to Low)</option>
            </select>
          </div>
          {hasActiveFilters && (
            <button type="button" onClick={resetAllFilters} className="ml-auto font-bold text-[#A64B42] hover:underline">
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* MOBILE BOTTOM SHEET */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 backdrop-blur-xs lg:hidden">
          <div className="w-full max-h-[85vh] overflow-y-auto rounded-t-3xl bg-card border-t border-[#D4C7A9] p-5 shadow-2xl" style={{ paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))" }}>
            <div className="flex items-center justify-between pb-3 border-b border-[#D4C7A9]/60">
              <h3 className="font-lora text-lg font-bold text-[#2B1D1A]">Filter &amp; Sort</h3>
              <button type="button" onClick={() => setMobileFilterOpen(false)} className="p-1 text-lg font-bold text-[#6E5C50] hover:text-[#A64B42]" aria-label="Close filters">✕</button>
            </div>
            <div className="space-y-4 py-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6E5C50] mb-1.5">Category</label>
                <select value={selectedCategory} onChange={(e) => { setSelectedCategory(e.target.value); setCurrentPage(1); }} className="w-full rounded-xl border border-[#D4C7A9] bg-white p-3 text-sm text-[#2B1D1A]">
                  {filterCategories.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6E5C50] mb-1.5">Availability</label>
                <div className="grid grid-cols-3 gap-2">
                  {(["all", "in-stock", "out-of-stock"] as const).map((status) => (
                    <button key={status} type="button" onClick={() => { setStockFilter(status); setCurrentPage(1); }}
                      className={`rounded-xl py-2 px-1 text-xs font-bold border transition-colors ${stockFilter === status ? "bg-[#A64B42] text-white border-[#A64B42]" : "bg-white text-[#2B1D1A] border-[#D4C7A9]"}`}>
                      {status === "all" ? "All" : status === "in-stock" ? "In Stock" : "Out of Stock"}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#6E5C50] mb-1.5">Sort By</label>
                <select value={sortBy} onChange={(e) => { setSortBy(e.target.value as "newest" | "name-asc" | "price-asc" | "price-desc"); setCurrentPage(1); }} className="w-full rounded-xl border border-[#D4C7A9] bg-white p-3 text-sm text-[#2B1D1A]">
                  <option value="newest">Default Order</option>
                  <option value="name-asc">Name (A–Z)</option>
                  <option value="price-asc">Price (Low to High)</option>
                  <option value="price-desc">Price (High to Low)</option>
                </select>
              </div>
            </div>
            <div className="flex gap-2 pt-2 border-t border-[#D4C7A9]/60">
              <button type="button" onClick={resetAllFilters} className="flex-1 rounded-xl border border-[#D4C7A9] bg-white py-3 text-xs font-bold text-[#2B1D1A]">Reset</button>
              <button type="button" onClick={() => setMobileFilterOpen(false)} className="flex-1 rounded-xl bg-[#A64B42] py-3 text-xs font-bold text-white shadow-sm">Apply ({filteredProducts.length})</button>
            </div>
          </div>
        </div>
      )}

      {/* LOADING STATE */}
      {loading && (
        <div className="rounded-2xl border border-[#D4C7A9] bg-white p-8 text-center text-sm text-[#6E5C50]">
          Loading catalogue products...
        </div>
      )}

      {/* EMPTY STATE */}
      {!loading && !error && filteredProducts.length === 0 && (
        <div className="rounded-2xl border border-[#D4C7A9] bg-card p-8 text-center shadow-xs">
          <p className="font-lora text-lg font-bold text-[#2B1D1A]">
            {products.length === 0 ? "No products in Firestore yet." : "No matching products found."}
          </p>
          <p className="mt-1 text-xs sm:text-sm text-[#6E5C50]">
            {products.length === 0
              ? "Use \u201cAdd Product\u201d to create your first item, or \u201cImport Samples\u201d to seed from default catalogue."
              : "Try loosening your search terms or clearing the active filters."}
          </p>
          {hasActiveFilters && (
            <button type="button" onClick={resetAllFilters} className="mt-4 rounded-xl bg-[#A64B42] px-4 py-2 text-xs font-bold text-white">Clear Filters</button>
          )}
        </div>
      )}

      {/* DESKTOP PRODUCT VIEWS */}
      {!loading && filteredProducts.length > 0 && (
        <div className={viewMode === "list" ? "hidden lg:flex flex-col gap-2" : viewMode === "grid" ? "hidden lg:grid grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4" : "hidden lg:grid grid-cols-1 gap-4"}>
          {paginatedProducts.map((product) => (
            <article key={product.id} className={`min-w-0 overflow-hidden rounded-2xl border border-[#D4C7A9] bg-white shadow-xs transition-shadow hover:shadow-md ${viewMode === "list" ? "flex items-center gap-4 p-3" : viewMode === "large" ? "flex items-center gap-5 p-4 xl:p-5" : "flex flex-col p-3"}`}>
              <div className={`shrink-0 overflow-hidden rounded-xl border border-[#D4C7A9]/50 bg-[#F1ECE5] ${viewMode === "list" ? "h-16 w-16" : viewMode === "large" ? "h-28 w-28 xl:h-36 xl:w-36" : "aspect-[4/3] w-full"}`}>
                {product.src ? <img src={product.src} alt={product.name} className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-xs text-[#8A7A70]">No image</div>}
              </div>
              <div className={`min-w-0 ${viewMode === "list" || viewMode === "large" ? "flex-1" : "mt-3"}`}>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="min-w-0 break-words font-bold text-[#2B1D1A]">{product.name}</h3>
                  <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold ${product.available ? "border-green-200 bg-green-50 text-green-700" : "border-red-200 bg-red-50 text-red-700"}`}>
                    {product.available ? "In Stock" : "Out of Stock"}
                  </span>
                </div>
                <p className="mt-1 text-sm text-[#6E5C50]">{product.category}</p>
                <p className="mt-1 font-bold text-[#A64B42]">Rs. {product.price}</p>
                {viewMode === "large" && <p className="mt-2 line-clamp-2 text-sm text-[#6E5C50]">{product.description}</p>}
              </div>
              <div className={`flex gap-2 ${viewMode === "list" ? "shrink-0 items-center" : viewMode === "large" ? "w-full flex-wrap justify-end lg:w-auto lg:flex-col xl:flex-row" : "mt-3 flex-col border-t border-[#EADFD5] pt-3"}`}>
                <button type="button" disabled={busyProductId === product.id} onClick={() => onToggleStock(product)} className={`rounded-lg border border-[#D4C7A9] bg-white px-3 py-2 text-xs font-bold text-[#2B1D1A] transition-colors hover:bg-[#FAF7F2] disabled:opacity-60 ${viewMode === "list" ? "whitespace-nowrap" : ""}`}>
                  {product.available ? "Mark Out of Stock" : "Mark In Stock"}
                </button>
                <div className="flex gap-2">
                  <button type="button" onClick={() => onEdit(product)} className="flex-1 rounded-lg bg-[#A64B42] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#8B3D35]">Edit</button>
                  <button type="button" disabled={busyProductId === product.id} onClick={() => onDelete(product)} className="flex-1 rounded-lg border border-red-200 bg-white px-4 py-2 text-xs font-bold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-60">
                    {busyProductId === product.id ? "..." : "Delete"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* MOBILE LIST VIEW */}
      {!loading && filteredProducts.length > 0 && viewMode === "list" && (
        <div className="grid grid-cols-1 gap-2.5 lg:hidden">
          {paginatedProducts.map((product) => (
            <article key={product.id} className="flex min-w-0 items-center gap-2.5 rounded-xl border border-[#D4C7A9] bg-white p-2.5 shadow-xs">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-[#D4C7A9]/50 bg-[#F1ECE5]">
                {product.src ? <img src={product.src} alt={product.name} className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-[9px] text-[#8A7A70]">No image</div>}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1">
                  <h3 className="max-w-full break-words text-xs font-bold text-[#2B1D1A]">{product.name}</h3>
                  <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-bold ${product.available ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
                    {product.available ? "In Stock" : "Out"}
                  </span>
                </div>
                <p className="mt-1 text-xs font-bold text-[#A64B42]">Rs. {product.price}</p>
                <p className="mt-0.5 truncate text-[10px] text-[#6E5C50]">{product.category}</p>
              </div>
              <div className="flex shrink-0 flex-col gap-1">
                <button type="button" disabled={busyProductId === product.id} onClick={() => onToggleStock(product)} className="rounded-md border border-[#D4C7A9] px-2 py-1.5 text-[10px] font-bold text-[#2B1D1A] disabled:opacity-60">Stock</button>
                <button type="button" onClick={() => onEdit(product)} className="rounded-md bg-[#A64B42] px-2.5 py-1.5 text-[10px] font-bold text-white">Edit</button>
                <button type="button" disabled={busyProductId === product.id} onClick={() => onDelete(product)} className="rounded-md border border-red-200 px-2.5 py-1.5 text-[10px] font-bold text-red-600 disabled:opacity-60">
                  {busyProductId === product.id ? "..." : "Delete"}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* MOBILE GRID VIEW */}
      {!loading && filteredProducts.length > 0 && viewMode === "grid" && (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:hidden">
          {paginatedProducts.map((product) => (
            <div key={product.id} className="flex min-w-0 flex-col justify-between rounded-2xl border border-[#D4C7A9] bg-white p-3 shadow-xs transition-shadow hover:shadow-md">
              <div>
                <div className="relative mb-2.5 aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#D4C7A9]/40 bg-[#F1ECE5]">
                  {product.src ? <img src={product.src} alt={product.name} className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-xs text-[#8A7A70]">No image</div>}
                  <span className={`absolute right-1.5 top-1.5 rounded-full px-1.5 py-0.5 text-[9px] font-bold ${product.available ? "border border-green-200 bg-green-100/90 text-green-800" : "border border-red-200 bg-red-100/90 text-red-800"}`}>
                    {product.available ? "In Stock" : "Out"}
                  </span>
                  <span className="absolute bottom-1.5 left-1.5 max-w-[calc(100%-0.75rem)] truncate rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-semibold text-[#A64B42]">{product.category}</span>
                </div>
                <h3 className="line-clamp-2 break-words text-xs font-bold text-[#2B1D1A] sm:text-sm">{product.name}</h3>
                <p className="mt-1 text-xs font-bold text-[#A64B42] sm:text-sm">Rs. {product.price}</p>
              </div>
              <div className="mt-3 flex flex-col gap-1.5 border-t border-[#EADFD5] pt-2.5">
                <button type="button" disabled={busyProductId === product.id} onClick={() => onToggleStock(product)} className="w-full rounded-lg border border-[#D4C7A9] bg-white py-1.5 text-[10px] font-bold text-[#2B1D1A] hover:bg-[#FAF7F2] disabled:opacity-60 sm:text-xs">
                  {product.available ? "Mark Out of Stock" : "Mark In Stock"}
                </button>
                <div className="flex gap-1.5">
                  <button type="button" onClick={() => onEdit(product)} className="min-w-0 flex-1 rounded-lg bg-[#A64B42] py-1.5 text-xs font-bold text-white hover:bg-[#8B3D35]">Edit</button>
                  <button type="button" disabled={busyProductId === product.id} onClick={() => onDelete(product)} className="min-w-0 flex-1 rounded-lg border border-red-200 bg-white py-1.5 text-xs font-bold text-red-600 hover:bg-red-50 disabled:opacity-60">
                    {busyProductId === product.id ? "..." : "Delete"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* PAGINATION */}
      {!loading && filteredProducts.length > 0 && (
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl border border-[#D4C7A9] bg-card p-3 sm:p-4 text-xs">
          <span className="text-[#6E5C50] font-medium text-center sm:text-left">
            Showing <strong className="text-[#2B1D1A]">{startIndex + 1}</strong> to{" "}
            <strong className="text-[#2B1D1A]">{Math.min(startIndex + ITEMS_PER_PAGE, filteredProducts.length)}</strong>{" "}
            of <strong className="text-[#2B1D1A]">{filteredProducts.length}</strong> items
          </span>
          <div className="flex items-center gap-1.5">
            <button type="button" disabled={currentSafePage <= 1} onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} className="rounded-lg border border-[#D4C7A9] bg-white px-3 py-1.5 font-bold text-[#2B1D1A] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#FAF7F2]">← Prev</button>
            <span className="px-2 font-bold text-[#2B1D1A]">Page {currentSafePage} of {totalPages}</span>
            <button type="button" disabled={currentSafePage >= totalPages} onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} className="rounded-lg border border-[#D4C7A9] bg-white px-3 py-1.5 font-bold text-[#2B1D1A] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#FAF7F2]">Next →</button>
          </div>
        </div>
      )}
    </section>
  );
}
