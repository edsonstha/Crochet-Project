import { useEffect, useState } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "../Page/Footer";
import { ProductCard } from "./ProductCard";
import { Link } from "react-router-dom";
import { scrollToTop } from "./utils/scrollTop";
import { getProducts } from "../services/productService";
import type { Product } from "../data/Products";
import "./css/Home.css";

export function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProducts() {
      try {
        setError("");
        const data = await getProducts();

        // Shuffle the products once when they are loaded, then show up to five.
        const shuffledProducts = [...data].sort(() => Math.random() - 0.5);
        setProducts(shuffledProducts);
      } catch (error) {
        console.error("Failed to load featured products:", error);
        setError("We couldn't load our products right now. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const featuredProducts = products.slice(0, 5);

  return (
    <div id="home" className="relative">
      <Navbar />

      {/* Background decorative image */}
<img
  src="/bg-image.png"
  alt=""
  aria-hidden="true"
  className="hidden lg:block absolute top-15 right-4 w-[900px] max-w-none pointer-events-none select-none"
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
            {loading && (
              <p className="col-span-full text-center text-[#6E5C50] py-8">
                Loading our products...
              </p>
            )}

            {!loading && error && (
              <p className="col-span-full text-center text-red-700 py-8" role="alert">
                {error}
              </p>
            )}

            {!loading && !error && featuredProducts.length === 0 && (
              <p className="col-span-full text-center text-[#6E5C50] py-8">
                No products are available yet. Please check back soon!
              </p>
            )}

            {!loading && !error &&
              featuredProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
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
