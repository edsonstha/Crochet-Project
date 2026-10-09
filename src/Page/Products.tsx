import { useState, useEffect } from "react";
import { ProductCard } from "../component/ProductCard";
import { Navbar } from "../component/Navbar";
import { Footer } from "./Footer";
import { FilterProduct } from "./../component/FilterProduct";
import { useLocation } from "react-router-dom";
import { getProducts } from "../services/productService";
import type { Product } from "../data/Products";

export type Filters = {
  category: string;
  search: string;
  inStockOnly: boolean;
  maxPrice: number;
  sortBy: string;
};

const DEFAULT_FILTERS: Filters = {
  category: "All",
  search: "",
  inStockOnly: false,
  maxPrice: 2500,
  sortBy: "featured",
};

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        console.error(err);
        setError("Unable to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollToTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location.state]);

  // Load filters from localStorage, fall back to defaults
  const [filters, setFilters] = useState<Filters>(() => {
    const saved = localStorage.getItem("productFilter");
    if (!saved) return DEFAULT_FILTERS;

    try {
      return { ...DEFAULT_FILTERS, ...JSON.parse(saved) };
    } catch (error) {
      console.error("Failed to parse saved filters:", error);
      return DEFAULT_FILTERS;
    }
  });

  // Persist filters to localStorage on change
  useEffect(() => {
    localStorage.setItem("productFilter", JSON.stringify(filters));
  }, [filters]);

  const filtered = products
    .filter(
      (p) => filters.category === "All" || p.category === filters.category,
    )
    .filter((p) => !filters.inStockOnly || p.available)
    .filter((p) => Number(p.price) <= filters.maxPrice)
    .filter(
      (p) =>
        p.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        p.description.toLowerCase().includes(filters.search.toLowerCase()),
    )
    .sort((a, b) => {
      if (filters.sortBy === "price-asc")
        return Number(a.price) - Number(b.price);
      if (filters.sortBy === "price-desc")
        return Number(b.price) - Number(a.price);
      if (filters.sortBy === "name-asc") return a.name.localeCompare(b.name);
      return 0;
    });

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
        />
        <div className="grid min-w-0 flex-1 grid-cols-2 items-start gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {loading ? (
            <p>Loading products...</p>
          ) : error ? (
            <p className="text-red-600">{error}</p>
          ) : filtered.length === 0 ? (
            <p>No products found.</p>
          ) : (
            filtered.map((item) => <ProductCard key={item.id} product={item} />)
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
