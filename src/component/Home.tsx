import { useMemo } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "../Page/Footer";
import { ProductCard } from "./ProductCard";
import { Link } from "react-router-dom";
import { scrollToTop } from "./utils/scrollTop";
import { useProducts } from "../hooks/useProducts";
import { pickRandom } from "./FilterProduct";
import "./css/Home.css";

const messages = [
  "Handmade with Love",
  "Unique Crochet Gifts",
  "Crafted with Care",
  "Made Just for You",
  "Every Stitch Tells a Story",
  "Thoughtfully Handmade",
  "Made with Heart",
  "Beautifully Crafted",
];

export function Marquee() {
  return (
    <section
      className="w-full overflow-hidden bg-[#A64B42] py-2.5 sm:py-3 lg:py-3.5"
      aria-label="Shrestha Crochet: handmade with love, unique crochet gifts, crafted with care, made just for you"
    >
      <div
      
        className="flex w-max animate-marquee hover:[animation-play-state:paused]"
        aria-hidden="true"
      >
{[0, 1, 2, 3].map((group) => (
  <div
    key={group}
    className="flex shrink-0 items-center gap-5 pr-5 sm:gap-7 sm:pr-7 lg:gap-9 lg:pr-9"
  >
    {messages.map((message) => (
      <span
        key={`${group}-${message}`}
        className="inline-flex shrink-0 items-center gap-5 whitespace-nowrap font-quicksand text-[10px] font-bold uppercase tracking-[0.08em] text-[#FFF9F1] sm:gap-7 sm:text-xs sm:tracking-[0.1em] lg:gap-9 lg:text-sm lg:tracking-[0.12em]"
      >
        {message}
        <span className="text-[#E8DFC9]" aria-hidden="true">
          ✿
        </span>
      </span>
    ))}
  </div>
))}
      </div>
    </section>
  );
}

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
  const featuredProducts = useMemo(() => pickRandom(products, 5), [products]);

  return (
    <div id="home" className="relative">
      <Navbar />

      <img
        src="/bg-image.png"
        alt="bag image"
        width={900}
        className="hidden md:block absolute top-15 right-4 pointer-events-none"
      />

      {/* ==================== SECTION 1 — HERO ==================== */}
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
      <Marquee />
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

      {/* ==================== SECTION 3 — BEHIND THE STITCHES ==================== */}
      <section
        id="behind-the-stitches"
        aria-labelledby="behind-the-stitches-title"
        className="bg-[#E8DFC9] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          {/* Mobile: collage on top, text below. Desktop: two-column editorial. */}
          <div className="flex flex-col gap-8 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20">
            {/* ---------- PHOTO COLLAGE ---------- */}
            <div className="w-full">
              <div className="grid grid-cols-[1.3fr_1fr] grid-rows-[1fr_0.68fr] gap-2.5 sm:gap-3.5 lg:gap-4">
                {/* Main portrait image — spans 2 rows */}
                <img
                  src="/bg1.png"
                  alt="Hands crocheting floral motifs with beige yarn"
                  className="row-span-2 h-full w-full rounded-xl object-cover object-center shadow-md
                    min-h-[15rem] sm:min-h-[20rem] lg:min-h-[31rem]
                    sm:rounded-2xl"
                  loading="lazy"
                />

                {/* Top-right supporting image */}
                <img
                  src="/bg2.png"
                  alt="Handmade crochet detail"
                  className="h-full w-full rounded-xl object-cover object-center shadow-md
                    min-h-[7rem] sm:min-h-[9.5rem] lg:min-h-[15rem]
                    sm:rounded-2xl"
                  loading="lazy"
                />

                {/* Bottom-right supporting image */}
                <img
                  src="/bg3.png"
                  alt="Soft crochet yarn piece"
                  className="h-full w-full rounded-xl object-cover object-center shadow-md
                    min-h-[7rem] sm:min-h-[9.5rem] lg:min-h-[15rem]
                    sm:rounded-2xl"
                  loading="lazy"
                />
              </div>
            </div>

            {/* ---------- STORY TEXT ---------- */}
            <div className="w-full max-w-xl lg:max-w-none">
              <p className="font-quicksand text-[11px] font-bold uppercase tracking-[0.2em] text-[#A64B42] sm:text-xs sm:tracking-[0.3em] lg:text-sm lg:tracking-[0.35em]">
                ✦ Behind the Stitches ✦
              </p>

              <h2
                id="behind-the-stitches-title"
                className="mt-2.5 font-lora text-xl font-bold leading-snug text-[#2B1D1A]
                  sm:mt-3 sm:text-2xl lg:text-4xl lg:leading-tight"
              >
                Made slowly, thoughtfully, and with heart.
              </h2>

              <p
                className="mt-3 font-quicksand text-[13px] leading-relaxed text-[#6E5C50]
                sm:mt-4 sm:text-sm lg:mt-5 lg:text-base"
              >
                Every Shrestha Crochet piece begins with a simple idea, soft
                yarn, and a little time. Each loop is shaped by hand in a small
                studio, turning everyday materials into keepsakes made to be
                loved.
              </p>

              <Link
                to="/About"
                onClick={() => scrollToTop(900)}
                className="mt-5 inline-flex min-h-[2.75rem] items-center rounded-xl
                  border border-[#A64B42] px-4 py-2 font-nunito text-[13px] font-bold
                  text-[#A64B42] transition-all duration-300
                  hover:bg-[#A64B42] hover:text-white
                  focus:outline-none focus:ring-2 focus:ring-[#A64B42]/30
                  sm:mt-6 sm:px-5 sm:text-sm
                  lg:mt-8 lg:px-6 lg:py-2.5 lg:text-base"
              >
                Explore our journey →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
