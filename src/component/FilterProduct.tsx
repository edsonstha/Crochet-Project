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
        filters.category === "All" || product.category === filters.category,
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
  setFilters: (f: Filters) => void;
  filtered: number;
  categories: string[];
};
export function FilterProduct({ filters, setFilters, filtered, categories }: Props) {
  const update = <K extends keyof Filters>(key: K, value: Filters[K]) =>
    setFilters({ ...filters, [key]: value });

  return (
    <div className="w-full shrink-0 self-start rounded-2xl bg-[#dbcfba]/60 p-4 sm:p-5 lg:w-65">
      <p className="mb-5 font-serif text-xl font-semibold sm:mb-6 sm:text-2xl">
        Filter
      </p>

      {/* SEARCH */}
      <div className="mb-6">
        <p className="text-xs font-semibold text-[#6E5C50] uppercase tracking-wider mb-3">
          Search
        </p>
        <input
          type="text"
          value={filters.search}
          onChange={(e) => update("search", e.target.value)}
          placeholder="Search products..."
          className="w-full bg-white rounded-xl px-3 py-2 text-sm border border-[#D4C7A9] focus:outline-none focus:border-[#A64B42]"
        />
      </div>

      {/* CATEGORY */}
      <div className="mb-6">
        <p className="text-xs font-semibold text-[#6E5C50] uppercase tracking-wider mb-3">
          Category
        </p>
        <div className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => update("category", item)}
              className={`min-h-10 px-3.5 py-1.5 rounded-full cursor-pointer transition-all text-sm font-medium ${
                filters.category === item
                  ? "bg-[#A64B42] text-white shadow-md"
                  : "bg-white text-[#2B1D1A] hover:bg-[#A64B42]/10 border border-[#D4C7A9]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* PRICE RANGE */}
      <div className="mb-6">
        <p className="text-xs font-semibold text-[#6E5C50] uppercase tracking-wider mb-3">
          Max Price
        </p>
        <input
          type="range"
          min={250}
          max={2500}
          step={50}
          value={filters.maxPrice}
          onChange={(e) => update("maxPrice", Number(e.target.value))}
          className="w-full accent-[#A64B42] cursor-pointer"
        />
        <div className="flex justify-between text-xs text-[#6E5C50] mt-1">
          <span>Rs. 250</span>
          <span className="font-semibold text-[#A64B42]">
            Rs. {filters.maxPrice}
          </span>
        </div>
      </div>

      {/* AVAILABILITY */}
      <div className="mb-6">
        <p className="text-xs font-semibold text-[#6E5C50] uppercase tracking-wider mb-3">
          Availability
        </p>
        <label className="flex items-center gap-2 cursor-pointer text-sm text-[#2B1D1A]">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) => update("inStockOnly", e.target.checked)}
            className="accent-[#A64B42] w-4 h-4 cursor-pointer"
          />
          In Stock only ({filtered})
        </label>
      </div>

      {/* SORT BY */}
      <div>
        <p className="text-xs font-semibold text-[#6E5C50] uppercase tracking-wider mb-3">
          Sort By
        </p>
        <select
          value={filters.sortBy}
          onChange={(e) => update("sortBy", e.target.value)}
          className="w-full bg-white rounded-xl p-2 text-sm border border-[#D4C7A9] cursor-pointer focus:outline-none focus:border-[#A64B42]"
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="name-asc">Name: A–Z</option>
        </select>
      </div>
    </div>
  );
}
