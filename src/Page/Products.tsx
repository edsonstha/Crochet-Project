import { useState, useEffect } from "react";
import { products } from "../data/Products";
import { ProductCard } from "../component/ProductCard";
import { Navbar } from "../component/Navbar";
import { Footer } from "./Footer";
import { FilterProduct } from "./../component/FilterProduct";
import { useLocation } from "react-router-dom";

export type Filters = {
  category: string;
  search: string;
  inStockOnly: boolean;
  maxPrice: number;
  sortBy: string;
};

export default function Products() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.state]);

  //for the localstorage
  const [filters, setFilters] = useState<Filters>(() => {
    const savedFilters = localStorage.getItem("productFilter");
    if (savedFilters) {
      try {
        return {
          search: "",
          category: "All",
          inStockOnly: false,
          maxPrice: 2500,
          sortBy: "featured",
          ...JSON.parse(savedFilters),
        };
      } catch (error) {
        console.error(error);
      }
    }
  });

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
          {filtered.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}
