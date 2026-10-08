
import { products } from "../data/Products";
import type { Filters } from "../Page/Products";

type Props = {
  filters: Filters;
  setFilters: (f: Filters) => void;
};

export function FilterProduct({ filters, setFilters }: Props) {
  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const update = <K extends keyof Filters>(key: K, value: Filters[K]) =>
    setFilters({ ...filters, [key]: value });

  return (
    <div className="w-full shrink-0 self-start rounded-2xl bg-[#dbcfba]/60 p-4 sm:p-5 lg:w-65">
      <p className="mb-5 font-serif text-xl font-semibold sm:mb-6 sm:text-2xl">Filter</p>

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
              className={`min-h-10 px-3 py-1.5 rounded-full cursor-pointer transition-all text-sm font-medium ${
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
          In Stock only (
          {filters.inStockOnly
            ? products.filter((p) => p.available).length
            : products.length}
          )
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
