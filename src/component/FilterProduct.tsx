import { useEffect, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { Product } from "../data/Products";

export type Filters = {
  category: string;
  search: string;
  inStockOnly: boolean;
  maxPrice: number;
  sortBy: string;
};

export const DEFAULT_FILTERS: Filters = {
  category: "All",
  search: "",
  inStockOnly: false,
  maxPrice: 2500,
  sortBy: "featured",
};

export function normalizeCategory(value: string): string {
  return value.trim().replace(/\s+/g, " ").toLowerCase();
}

export function normalizeFilters(value: unknown): Filters {
  if (!value || typeof value !== "object") return DEFAULT_FILTERS;

  const saved = value as Partial<Filters>;

  return {
    category:
      typeof saved.category === "string"
        ? saved.category
        : DEFAULT_FILTERS.category,
    search:
      typeof saved.search === "string" ? saved.search : DEFAULT_FILTERS.search,
    inStockOnly:
      typeof saved.inStockOnly === "boolean"
        ? saved.inStockOnly
        : DEFAULT_FILTERS.inStockOnly,
    maxPrice:
      typeof saved.maxPrice === "number" &&
      Number.isFinite(saved.maxPrice) &&
      saved.maxPrice >= 0
        ? saved.maxPrice
        : DEFAULT_FILTERS.maxPrice,
    sortBy:
      typeof saved.sortBy === "string" ? saved.sortBy : DEFAULT_FILTERS.sortBy,
  };
}

export function getCategories(products: Product[]): string[] {
  return [
    "All",
    ...Array.from(new Set(products.map((product) => product.category))),
  ];
}

function toPrice(value: string): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function matchesSearch(product: Product, search: string): boolean {
  const needle = search.trim().toLowerCase();

  if (!needle) return true;

  return (
    product.name.toLowerCase().includes(needle) ||
    product.description.toLowerCase().includes(needle) ||
    product.keyword.some((word) => word.toLowerCase().includes(needle))
  );
}

export function filterProducts(
  products: Product[],
  filters: Filters,
): Product[] {
  return products
    .filter(
      (product) =>
        filters.category === "All" ||
        normalizeCategory(product.category) === normalizeCategory(filters.category),
    )
    .filter((product) => !filters.inStockOnly || product.available)
    .filter((product) => toPrice(product.price) <= filters.maxPrice)
    .filter((product) => matchesSearch(product, filters.search))
    .sort((a, b) => {
      switch (filters.sortBy) {
        case "price-asc":
          return toPrice(a.price) - toPrice(b.price);
        case "price-desc":
          return toPrice(b.price) - toPrice(a.price);
        case "name-asc":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });
}

export function pickRandom(products: Product[], count: number): Product[] {
  return [...products].sort(() => Math.random() - 0.5).slice(0, count);
}

type Props = {
  filters: Filters;
  setFilters: Dispatch<SetStateAction<Filters>>;
  filtered: number;
  categories: string[];
};

export function FilterProduct({
  filters,
  setFilters,
  filtered,
  categories,
}: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const update = <K extends keyof Filters>(key: K, value: Filters[K]) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  useEffect(() => {
    if (!mobileOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [mobileOpen]);

  return (
    <>
      <div className="w-full shrink-0 self-start lg:w-65">
        <div className="mb-3 flex items-center gap-2 lg:hidden">
          <label className="relative min-w-0 flex-1">
            <span className="sr-only">Search products</span>
            <input
              type="search"
              value={filters.search}
              onChange={(event) => update("search", event.target.value)}
              placeholder="Search bags, flowers, keychains..."
              className="min-h-11 w-full rounded-xl border border-[#D4C7A9] bg-white px-3 pr-10 text-sm text-[#2B1D1A] shadow-sm outline-none transition focus:border-[#A64B42] focus:ring-2 focus:ring-[#A64B42]/20"
            />
            {filters.search && (
              <button
                type="button"
                onClick={() => update("search", "")}
                aria-label="Clear search"
                className="absolute right-1 top-1/2 inline-flex min-h-9 min-w-9 -translate-y-1/2 items-center justify-center rounded-full text-lg text-[#6E5C50] hover:bg-[#A64B42]/10"
              >
                ×
              </button>
            )}
          </label>
          <label className="sr-only" htmlFor="mobile-sort">
            Sort products
          </label>
          <select
            id="mobile-sort"
            value={filters.sortBy}
            onChange={(event) => update("sortBy", event.target.value)}
            className="min-h-11 max-w-[7.5rem] rounded-xl border border-[#D4C7A9] bg-white px-2 text-xs font-bold text-[#2B1D1A] shadow-sm outline-none focus:border-[#A64B42] focus:ring-2 focus:ring-[#A64B42]/20"
          >
            <option value="featured">Sort</option>
            <option value="price-asc">Price: Low</option>
            <option value="price-desc">Price: High</option>
            <option value="name-asc">Name: A-Z</option>
          </select>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={mobileOpen}
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl border border-[#D4C7A9] bg-white px-3 text-sm font-bold text-[#2B1D1A] shadow-sm transition hover:bg-[#A64B42]/10 focus:outline-none focus:ring-2 focus:ring-[#A64B42]/30"
          >
            <span>Filter</span>
            <span aria-hidden="true">☰</span>
          </button>
        </div>

        <div className="mb-4 flex gap-2 overflow-x-auto pb-1 lg:hidden" aria-label="Product categories">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => update("category", category)}
              aria-pressed={filters.category === category}
              className={`min-h-10 shrink-0 rounded-full px-3.5 text-xs font-bold transition ${
                filters.category === category
                  ? "bg-[#A64B42] text-white shadow-sm"
                  : "border border-[#D4C7A9] bg-white text-[#2B1D1A] hover:bg-[#A64B42]/10"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <aside className="hidden rounded-2xl border border-[#D4C7A9]/40 bg-[#dbcfba]/60 p-4 sm:p-5 lg:block">
          <p className="mb-5 font-serif text-2xl font-semibold text-[#2B1D1A]">
            Filters
          </p>
          <FilterControls
            filters={filters}
            categories={categories}
            filtered={filtered}
            update={update}
            onReset={resetFilters}
          />
        </aside>
      </div>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-end bg-black/35 lg:hidden"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setMobileOpen(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-filter-title"
            className="max-h-[68vh] w-full overflow-y-auto rounded-t-3xl bg-[#fbf8f3] px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3 shadow-2xl"
          >
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#D4C7A9]" />
            <div className="mb-4 flex items-center justify-between">
              <h2 id="mobile-filter-title" className="font-lora text-xl font-bold text-[#2B1D1A]">
                Filter products
              </h2>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close filters"
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full text-2xl text-[#6E5C50] hover:bg-[#A64B42]/10 focus:outline-none focus:ring-2 focus:ring-[#A64B42]/30"
              >
                ×
              </button>
            </div>

            <FilterControls
              filters={filters}
              categories={categories}
              filtered={filtered}
              update={update}
              onReset={resetFilters}
            />

            <div className="sticky bottom-0 mt-5 flex gap-2 bg-[#fbf8f3] pt-3">
              <button
                type="button"
                onClick={resetFilters}
                className="min-h-11 flex-1 rounded-xl border border-[#D4C7A9] bg-white px-4 text-sm font-bold text-[#2B1D1A]"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="min-h-11 flex-[1.5] rounded-xl bg-[#A64B42] px-4 text-sm font-bold text-white"
              >
                Show {filtered} {filtered === 1 ? "product" : "products"}
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}

type FilterControlsProps = {
  filters: Filters;
  categories: string[];
  filtered: number;
  update: <K extends keyof Filters>(key: K, value: Filters[K]) => void;
  onReset: () => void;
};

function FilterControls({
  filters,
  categories,
  filtered,
  update,
  onReset,
}: FilterControlsProps) {
  return (
    <div>
      <div className="mb-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#6E5C50]">
          Search
        </p>
        <input
          type="search"
          value={filters.search}
          onChange={(event) => update("search", event.target.value)}
          placeholder="Search products..."
          className="min-h-11 w-full rounded-xl border border-[#D4C7A9] bg-white px-3 text-sm outline-none focus:border-[#A64B42] focus:ring-2 focus:ring-[#A64B42]/20"
        />
      </div>

      <div className="mb-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#6E5C50]">
          Category
        </p>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => update("category", category)}
              aria-pressed={filters.category === category}
              className={`min-h-10 rounded-full px-3.5 text-sm font-medium transition ${
                filters.category === category
                  ? "bg-[#A64B42] text-white shadow-md"
                  : "border border-[#D4C7A9] bg-white text-[#2B1D1A] hover:bg-[#A64B42]/10"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#6E5C50]">
          Price up to
        </p>
        <input
          aria-label="Maximum price"
          type="range"
          min={250}
          max={2500}
          step={50}
          value={filters.maxPrice}
          onChange={(event) => update("maxPrice", Number(event.target.value))}
          className="w-full cursor-pointer accent-[#A64B42]"
        />
        <div className="mt-1 flex justify-between text-xs text-[#6E5C50]">
          <span>Rs. 250</span>
          <span className="font-semibold text-[#A64B42]">
            Rs. {filters.maxPrice}
          </span>
        </div>
      </div>

      <div className="mb-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#6E5C50]">
          Availability
        </p>
        <label className="flex min-h-10 cursor-pointer items-center gap-2 text-sm text-[#2B1D1A]">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(event) => update("inStockOnly", event.target.checked)}
            className="h-4 w-4 accent-[#A64B42]"
          />
          In stock only ({filtered})
        </label>
      </div>

      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#6E5C50]">
          Sort by
        </p>
        <select
          value={filters.sortBy}
          onChange={(event) => update("sortBy", event.target.value)}
          className="min-h-11 w-full rounded-xl border border-[#D4C7A9] bg-white px-3 text-sm outline-none focus:border-[#A64B42] focus:ring-2 focus:ring-[#A64B42]/20"
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="name-asc">Name: A-Z</option>
        </select>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="mt-5 min-h-10 text-sm font-bold text-[#A64B42] underline underline-offset-4"
      >
        Reset filters
      </button>
    </div>
  );
}
