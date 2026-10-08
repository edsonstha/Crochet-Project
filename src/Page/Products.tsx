import { useState } from "react";
import { products } from "../data/Products";
import { ProductCard } from "../component/ProductCard";
import { Navbar } from "../component/Navbar";
import { Footer } from "./Footer";
import { FilterProduct } from "./../component/FilterProduct";

export type Filters = {
  category: string;
  search: string;
  inStockOnly: boolean;
  maxPrice: number;
  sortBy: string;
};

export default function Products() {
  const [filters, setFilters] = useState<Filters>({
    category: "All",
    search: "",
    inStockOnly: false,
    maxPrice: 2500,
    sortBy: "featured",
  });

  const filtered = products
    .filter((p) => filters.category === "All" || p.category === filters.category)
    .filter((p) => !filters.inStockOnly || p.available)
    .filter((p) => Number(p.price) <= filters.maxPrice)
    .filter(
      (p) =>
        p.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        p.description.toLowerCase().includes(filters.search.toLowerCase())
    )
    .sort((a, b) => {
      if (filters.sortBy === "price-asc") return Number(a.price) - Number(b.price);
      if (filters.sortBy === "price-desc") return Number(b.price) - Number(a.price);
      if (filters.sortBy === "name-asc") return a.name.localeCompare(b.name);
      return 0;
    });

  return (
    <>
      <Navbar />
      <div className="flex gap-8 px-10 py-10 pt-30">
        <FilterProduct filters={filters} setFilters={setFilters} />
        <div className="flex-1 grid grid-cols-[repeat(auto-fit,minmax(20rem,22rem))] gap-6 items-start">  {filtered.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}