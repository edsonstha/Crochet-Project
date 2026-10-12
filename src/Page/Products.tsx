import { useState, useEffect, useMemo } from "react";
import { ProductCard } from "../component/ProductCard";
import { Navbar } from "../component/Navbar";
import { Footer } from "./Footer";
import {
  DEFAULT_FILTERS,
  FilterProduct,
  filterProducts,
  getCategories,
  normalizeCategory,
  normalizeFilters,
  type Filters,
} from "../component/FilterProduct";
import { useLocation } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import { getCategories as getStoredCategories } from "../services/categoryService";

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
  const [storedCategories, setStoredCategories] = useState<string[]>([]);

  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollToTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location.state]);

  useEffect(() => {
    void getStoredCategories()
      .then((items) => setStoredCategories(items.map((item) => item.name)))
      .catch((categoryError) => {
        console.error("Failed to load stored categories:", categoryError);
      });
  }, []);

  const categories = useMemo(() => {
    const productCategories = getCategories(products).filter(
      (category) => category !== "All",
    );
    return [
      "All",
      ...Array.from(new Set([...storedCategories, ...productCategories])),
    ];
  }, [products, storedCategories]);

  const [filters, setFilters] = useState<Filters>(readSavedFilters);

  const effectiveFilters = useMemo(() => {
    const categoryIsAvailable =
      filters.category === "All" ||
      categories.length === 0 ||
      categories.some(
        (category) => normalizeCategory(category) === normalizeCategory(filters.category),
      );

    return categoryIsAvailable
      ? filters
      : { ...filters, category: "All" };
  }, [categories, filters]);

  const filtered = useMemo(
    () => filterProducts(products, effectiveFilters),
    [products, effectiveFilters],
  );

  useEffect(() => {
    localStorage.setItem(FILTERS_STORAGE_KEY, JSON.stringify(effectiveFilters));
  }, [effectiveFilters]);

  return (
    <>
      <Navbar />
      <header className="mx-auto max-w-7xl px-3 sm:px-6 pt-6 sm:pt-10 lg:mb-10 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4 sm:mb-6">
          <div>
            <p className="font-quicksand text-accent tracking-[0.25em] sm:tracking-[0.35em] text-xs sm:text-sm uppercase font-bold mb-1.5 sm:mb-2">
              ✦ Shop All ✦
            </p>
            <h1 className="font-lora font-black text-2xl sm:text-4xl lg:text-5xl text-text">
              All Products
            </h1>
          </div>
          <p className="font-quicksand text-text-muted text-xs sm:text-sm">
            {filtered.length} product{filtered.length !== 1 ? "s" : ""} available
          </p>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-3 pb-12 pt-0 sm:px-6 lg:flex-row lg:gap-8 lg:px-12">
        <FilterProduct
          filters={effectiveFilters}
          setFilters={setFilters}
          filtered={filtered.length}
          categories={categories}
        />
        <div className="grid min-w-0 flex-1 grid-cols-2 items-stretch gap-3 sm:gap-5 xl:grid-cols-3">
          {loading ? (
            <div className="col-span-2 grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="h-64 sm:h-72 animate-pulse rounded-xl border border-[#D4C7A9] bg-white/50"
                />
              ))}
            </div>
          ) : error ? (
            <p
              role="alert"
              className="col-span-2 rounded-xl border border-red-200 bg-red-50 p-5 text-red-700 sm:col-span-2 xl:col-span-3 text-sm font-quicksand"
            >
              {error}
            </p>
          ) : filtered.length === 0 ? (
            <div className="col-span-2 sm:col-span-2 xl:col-span-3 rounded-2xl border border-[#D4C7A9]/60 bg-card p-8 text-center">
              <p className="font-lora text-lg font-bold text-[#2B1D1A]">No products found</p>
              <p className="font-quicksand text-sm text-[#6E5C50] mt-1">Try adjusting your search or filters to see more handmade items.</p>
            </div>
          ) : (
            filtered.map((item) => <ProductCard key={item.id} product={item} />)
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
