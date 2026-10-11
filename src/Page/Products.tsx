import { useState, useEffect, useMemo } from "react";
import { ProductCard } from "../component/ProductCard";
import { Navbar } from "../component/Navbar";
import { Footer } from "./Footer";
import {
  DEFAULT_FILTERS,
  FilterProduct,
  filterProducts,
  getCategories,
  normalizeFilters,
  type Filters,
} from "../component/FilterProduct";
import { useLocation } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";

const FILTERS_STORAGE_KEY = "productFilter";

function readSavedFilters(): Filters {
  if (typeof window === "undefined") return DEFAULT_FILTERS;

  const saved = window.localStorage.getItem(FILTERS_STORAGE_KEY);

  if (!saved) return DEFAULT_FILTERS;

  try {
    return normalizeFilters(JSON.parse(saved));
  } catch (error) {
    console.error("Failed to parse saved filters:", error);
    return DEFAULT_FILTERS;
  }
}

export default function Products() {
  const { products, loading, error } = useProducts();

  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollToTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location.state]);

  const categories = useMemo(() => getCategories(products), [products]);

  const [filters, setFilters] = useState<Filters>(readSavedFilters);

  const filtered = useMemo(() => filterProducts(products, filters), [products, filters]);

  useEffect(() => {
    localStorage.setItem(FILTERS_STORAGE_KEY, JSON.stringify(filters));
  }, [filters]);

  return (
    <>
      <Navbar />
      <header className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 lg:mb-12 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="font-quicksand text-accent tracking-[0.35em] text-xs sm:text-sm uppercase mb-2">
              ✦ Shop All ✦
            </p>
            <h1 className="font-lora font-black text-3xl sm:text-4xl lg:text-5xl text-text">
              All Products
            </h1>
          </div>
          <p className="font-quicksand text-text-muted text-sm hidden sm:block">
            {filtered.length} product{filtered.length !== 1 ? "s" : ""} found
          </p>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 pb-10 pt-0 sm:px-8 lg:flex-row lg:gap-8 lg:px-12">
        <FilterProduct
          filters={filters}
          setFilters={setFilters}
          filtered={filtered.length}
          categories={categories}
        />
        <div className="grid min-w-0 flex-1 grid-cols-2 items-start gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {loading ? (
            <div className="col-span-2 grid grid-cols-2 gap-5 sm:col-span-2 xl:col-span-3 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="h-72 animate-pulse rounded-xl border border-[#D4C7A9] bg-white/50"
                />
              ))}
            </div>
          ) : error ? (
            <p
              role="alert"
              className="col-span-2 rounded-xl border border-red-200 bg-red-50 p-5 text-red-700 sm:col-span-2 xl:col-span-3"
            >
              {error}
            </p>
          ) : filtered.length === 0 ? (
            <p className="col-span-2 sm:col-span-2 xl:col-span-3">
              No products found.
            </p>
          ) : (
            filtered.map((item) => <ProductCard key={item.id} product={item} />)
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
