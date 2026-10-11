import { useMemo } from "react";

import { Navbar } from "./Navbar";
import { Footer } from "../Page/Footer";
import { ProductCard } from "./ProductCard";
import { Link } from "react-router-dom";
import { scrollToTop } from "./utils/scrollTop";
import { useProducts } from "../hooks/useProducts";
import { pickRandom } from "./FilterProduct";
import "./css/Home.css";

function FeaturedSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:gap-6">
      {Array.from({ length: 5 }).map((_, index) => (
        <div
          key={index}
          className="h-72 animate-pulse rounded-xl border border-[#D4C7A9] bg-white/50"
        />
      ))}
    </div>
  );
}

export function Home() {
  const { products, loading, error } = useProducts();

  // Pick the featured items once per load so the grid does not reshuffle on
  // every re-render.
  const featuredProducts = useMemo(() => pickRandom(products, 5), [products]);

  return (
    <div id="home" className="relative">
      <Navbar />

      {/* Background decorative image */}
      <img
        src="/bg-image.png"
        alt="bag image"
        width={900}
        className="absolute top-15 right-4 pointer-events-none"
      />

      {/* HERO SECTION */}
      <section className="relative mx-auto max-w-7xl px-5 pt-24 pb-20 sm:px-10 sm:pt-36 sm:pb-28 lg:px-16 lg:pt-52 lg:pb-36">
        <p className="font-quicksand text-[#A64B42] tracking-[0.2em] sm:tracking-[0.35em] text-xs sm:text-sm uppercase mb-3">
          ✦ Handmade Crochet ✦
        </p>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-recoleta font-bold leading-tight">
          Handmade with Love,
        </h1>
        <p className="text-2xl sm:text-4xl lg:text-5xl font-nunito mt-1">
          One Stitch at a Time
        </p>

        <p className="font-quicksand text-base sm:text-lg lg:text-xl text-[#2B1D1A]/70 mt-5 max-w-md">
          Toys · Bags · Dolls · Clothing · Rattles &amp; Teethers
        </p>

        <Link
          to="/products"
          onClick={() => scrollToTop(900)}
          className="inline-flex items-center gap-2 text-white text-base sm:text-lg lg:text-xl font-bold
    mt-6 px-6 sm:px-8 py-3 bg-[#A64B42] rounded-xl
    hover:bg-[#8B3D35] hover:scale-105
    transition-all duration-300 shadow-2xl"
        >
          Shop Now →
        </Link>
      </section>

      {/* FEATURED SECTION */}
      <section
        id="items"
        className="bg-linear-to-b from-[#E8DFC9] to-[#EFE4CE] pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          {/* Header */}
          <header className="text-center mb-10 lg:mb-12">
            <p className="font-quicksand text-[#A64B42] tracking-[0.35em] text-xs sm:text-sm uppercase mb-2">
              ✦ Our Collection ✦
            </p>
            <h2 className="font-lora font-bold text-2xl sm:text-3xl lg:text-4xl text-[#2B1D1A]">
              Featured Products
            </h2>
            <p className="font-quicksand text-sm sm:text-base text-[#6E5C50] mt-3 max-w-2xl mx-auto">
              Handpicked favorites — each piece made with care and attention to
              detail.
            </p>
          </header>

          {/* Products Grid */}
          <div
            className="grid grid-cols-2 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:gap-6"
            role="list"
            aria-label="Featured products"
          >
            {loading ? (
              <FeaturedSkeleton />
            ) : error ? (
              <p
                role="alert"
                className="sm:col-span-2 lg:col-span-3 rounded-xl border border-red-200 bg-red-50 p-5 text-center font-quicksand text-sm text-red-700"
              >
                {error}
              </p>
            ) : featuredProducts.length === 0 ? (
              <p className="sm:col-span-2 lg:col-span-3 text-center font-quicksand text-sm text-[#6E5C50]">
                No products have been published yet. Check back soon!
              </p>
            ) : (
              featuredProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))
            )}
          </div>

          {/* View All CTA */}
          <div className="text-center mt-12 sm:mt-16">
            <Link
              to="/products"
              onClick={() => scrollToTop(900)}
              className="group inline-flex items-center gap-2 bg-[#A64B42] text-white
                rounded-2xl px-6 sm:px-8 py-3 font-nunito font-bold text-sm sm:text-base
                shadow-lg hover:bg-[#8f4943] hover:shadow-xl
                transition-all duration-300 hover:-translate-y-0.5"
            >
              View All Products
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
