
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
        const shuffledProducts = [...data].sort(
          () => Math.random() - 0.5
        );
        setProducts(shuffledProducts);
      } catch (error) {
        console.error("Failed to load featured products:", error);
        setError(
          "We couldn't load our products right now. Please try again later."
        );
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
          Toys · Bags · Dolls · Clothing &amp; Many More
        </p>

        <Link
          to="/products"
          onClick={() => scrollToTop(900)}
          className="inline-flex items-center gap-2 text-white text-base sm:text-lg lg:text-xl font-bold
            mt-6 px-6 sm:px-8 py-3 bg-[#A64B42] rounded-xl
            hover:bg-[#8B3D35] hover:scale-105
            transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          Shop Now →
        </Link>
      </section>

      {/* FEATURED PRODUCTS SECTION */}
      <section
        id="items"
        className="bg-linear-to-b from-[#DFD8C3] via-[#E8DFC9] to-[#EFE4CE] pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20"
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
              Handpicked favorites — each piece made with care and attention
              to detail.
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
              <p
                className="col-span-full text-center text-red-700 py-8"
                role="alert"
              >
                {error}
              </p>
            )}

            {!loading && !error && featuredProducts.length === 0 && (
              <p className="col-span-full text-center text-[#6E5C50] py-8">
                No products are available yet. Please check back soon!
              </p>
            )}

            {!loading &&
              !error &&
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
                shadow-lg hover:bg-[#8B3D35] hover:shadow-xl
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

      {/* SPECIAL MOMENTS SECTION */}
      <section
        id="special-moments"
        className="bg-linear-to-br from-[#E4D6BE] via-[#E8DFC9] to-[#E3D6BF] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="order-1 lg:order-none">
            <img
              src="/bg4.png"
              alt="Handmade crochet lamb toy"
              className="rounded-3xl shadow-xl hover:shadow-2xl transition-shadow duration-300 w-full h-auto object-cover aspect-[4/3]"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = "/placeholder.png";
              }}
            />
          </div>

          <div className="order-2 lg:order-none">
            <p className="font-quicksand text-[#A64B42] tracking-[0.2em] sm:tracking-[0.35em] text-xs sm:text-sm uppercase mb-3">
              ✦ Made for Special Moments ✦
            </p>

            <h2 className="font-lora font-bold text-2xl sm:text-3xl lg:text-4xl text-[#2B1D1A] leading-tight">
              Little Gifts, Lasting Memories
            </h2>

            <p className="font-quicksand text-sm sm:text-base text-[#2B1D1A]/80 mt-5 leading-relaxed max-w-lg">
              Perfect for baby showers, birthdays, and quiet keepsakes — each
              piece is handmade to be remembered.
            </p>

            <Link
              to="/products"
              onClick={() => scrollToTop(900)}
              className="inline-flex items-center gap-2 mt-7 px-6 sm:px-8 py-3
                bg-[#A64B42] text-white font-nunito font-bold text-sm sm:text-base
                rounded-xl shadow-lg hover:bg-[#8B3D35] hover:scale-105
                transition-all duration-300"
            >
              Find a Special Gift →
            </Link>
          </div>
        </div>
      </section>

      {/* A PEEK INTO OUR WORLD SECTION */}
      <section
        id="peek"
        className="bg-[#D8CFB9] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <header className="text-center mb-10 lg:mb-12">
            <p className="font-quicksand text-[#A64B42] tracking-[0.35em] text-xs sm:text-sm uppercase mb-2">
              ✦ A Peek Into Our World ✦
            </p>

            <h2 className="font-lora font-bold text-2xl sm:text-3xl lg:text-4xl text-[#2B1D1A]">
              From Hands to Your Home
            </h2>

            <p className="font-quicksand text-sm sm:text-base text-[#5F5044] mt-3 max-w-2xl mx-auto">
              A little look at how each piece is made, finished, and packed
              with care.
            </p>
          </header>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 max-w-5xl mx-auto">
            <div className="overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300">
              <img
                src="/peek1.png"
                alt="Soft yarn skeins and wooden crochet hooks"
                className="w-full h-auto object-cover aspect-square transition-transform duration-500 hover:scale-105"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = "/placeholder.png";
                }}
              />
            </div>

            <div className="overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300">
              <img
                src="/peek2.png"
                alt="Finished handmade crochet lamb toy"
                className="w-full h-auto object-cover aspect-square transition-transform duration-500 hover:scale-105"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = "/placeholder.png";
                }}
              />
            </div>

            <div className="overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 col-span-2 sm:col-span-1">
              <img
                src="/peek3.png"
                alt="Hands crocheting a piece by hand"
                className="w-full h-auto object-cover aspect-square transition-transform duration-500 hover:scale-105"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = "/placeholder.png";
                }}
              />
            </div>
          </div>

          <div className="text-center mt-12 sm:mt-14 lg:mt-16">
            <Link
              to="/Social"
              onClick={() => scrollToTop(900)}
              className="group inline-flex items-center gap-2 bg-[#A64B42] text-white
                rounded-2xl px-6 sm:px-8 py-3 font-nunito font-bold text-sm sm:text-base
                shadow-lg hover:bg-[#8B3D35] hover:shadow-xl
                transition-all duration-300 hover:-translate-y-0.5"
            >
              Follow Our Journey
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* BEHIND THE STITCHES SECTION */}
      <section
        id="behind-the-stitches"
        className="relative overflow-x-hidden bg-linear-to-br from-[#DBD5C1] via-[#E5DCC8] to-[#E8DCC5] py-16 sm:py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          {/* Eyebrow */}
          <p className="text-center font-quicksand text-[#A64B42] tracking-[0.2em] sm:tracking-[0.35em] text-xs sm:text-sm uppercase mb-10 sm:mb-14">
            ✦ Behind the Stitches ✦
          </p>

          <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16 xl:gap-20 items-center">
            {/* LEFT — collage */}
            <div className="relative">
              {/* Decorative stitched ring */}
              <div
                aria-hidden="true"
                className="absolute -top-6 -left-6 hidden sm:block h-32 w-32 rounded-full border-[10px] border-[#A64B42]/15"
              />

              {/* Main image */}
              <div className="relative z-10 overflow-hidden rounded-3xl shadow-xl">
                <img
                  src="/bg3.png"
                  alt="Hands crocheting a handmade toy in warm natural light"
                  className="w-full h-auto object-cover aspect-[4/3]"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = "/placeholder.png";
                  }}
                />
              </div>

              {/* Two overlapping smaller images */}
              <div className="relative z-20 -mt-14 sm:-mt-16 ml-6 sm:ml-10 mr-6 sm:mr-10 grid grid-cols-2 gap-4 sm:gap-5">
                <div className="overflow-hidden rounded-2xl border-4 border-[#E8DFC9] shadow-lg">
                  <img
                    src="/bg1.png"
                    alt="Soft yarn skeins and wooden crochet hooks arranged on a surface"
                    className="w-full h-auto object-cover aspect-square"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = "/placeholder.png";
                    }}
                  />
                </div>

                <div className="overflow-hidden rounded-2xl border-4 border-[#E8DFC9] shadow-lg">
                  <img
                    src="/bg2.png"
                    alt="Finished handmade crochet lamb toy"
                    className="w-full h-auto object-cover aspect-square"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = "/placeholder.png";
                    }}
                  />
                </div>
              </div>
            </div>

            {/* RIGHT — text */}
            <div className="lg:pl-4">
              <h2 className="font-lora font-bold text-3xl sm:text-4xl lg:text-5xl text-[#2B1D1A] leading-[1.15]">
                Every Stitch
                <br className="hidden sm:block" />
                Tells a Story
              </h2>

              <p className="font-quicksand text-base sm:text-lg text-[#5F5044] mt-6 leading-relaxed max-w-lg">
                From a simple strand of yarn to something special, every
                creation begins with patience, creativity, and a little love.
              </p>

              <Link
                to="/Social"
                onClick={() => scrollToTop(900)}
                className="inline-flex items-center gap-2 mt-8 px-6 sm:px-8 py-3
                  bg-[#A64B42] text-white font-nunito font-bold text-sm sm:text-base
                  rounded-xl shadow-lg hover:bg-[#8B3D35] hover:scale-105
                  transition-all duration-300"
              >
                Discover Our Journey →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

