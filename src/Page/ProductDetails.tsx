import { useParams, Link } from "react-router-dom";
import { products } from "../data/Products";
import { Navbar } from "../component/Navbar";
import { useState, useEffect } from "react";
import { Footer } from "./Footer";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [product?.id]);

  if (!product) {
    return (
      <div>
        <Navbar />
        <section className="pt-40 pb-20 px-6 text-center">
          <p className="text-2xl font-black">Product Not Found</p>
          <Link to="/" className="text-[#A64B42] underline mt-4 inline-block">
            ← Back to Home
          </Link>
        </section>
      </div>
    );
  }

  // Absolute image path for WhatsApp preview
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const rawImagePath = product.src ?? "";
  const cleanImagePath = rawImagePath.startsWith("/")
    ? rawImagePath
    : `/${rawImagePath}`;
  const fullImageUrl = `${origin}${cleanImagePath}`;

  const phone = "9779843114156";
  const orderMessage = `Hello! I would like to place an order:

*Product:* ${product.name}
*Price:* Rs. ${product.price}
*Category:* ${product.category}

*Product Image:* ${fullImageUrl}`;

  const encodedMsg = encodeURIComponent(orderMessage);
  const whatsappUrl = `https://wa.me/${phone}?text=${encodedMsg}`;

  const images: string[] = [product.src ?? "", product.sec ?? ""].filter(
    Boolean,
  );

  const prev = () =>
    setActiveIndex((i) => (i - 1 + images.length) % images.length);
  const next = () =>
    setActiveIndex((i) => (i + 1) % images.length);

  return (
    <div>
      <Navbar />
      <section className="pt-40 pb-28 px-6">
        <Link
          to="/#products"
          className="inline-block mb-8 text-[#A64B42] font-bold hover:underline ml-30"
        >
          ← Back to Products
        </Link>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 rounded-2xl p-8">
          {/* Image column */}
          <div>
            <div className="relative overflow-hidden rounded-xl">
              <img
                src={`/${images[activeIndex]}`}
                alt={product.name}
                className="w-full h-96 object-cover transition-transform duration-500 hover:scale-125 cursor-zoom-in"
              />

              {/* Prev arrow */}
              <button
                onClick={prev}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-[#A64B42] font-bold text-2xl w-10 h-10 rounded-full shadow-md cursor-pointer flex items-center justify-center transition-all pb-1"
                aria-label="Previous image"
              >
                ‹
              </button>

              {/* Next arrow */}
              <button
                onClick={next}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-[#A64B42] font-bold text-2xl w-10 h-10 rounded-full shadow-md cursor-pointer flex items-center justify-center transition-all pb-1"
                aria-label="Next image"
              >
                ›
              </button>

              {/* Dots */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-all ${
                      activeIndex === i
                        ? "bg-[#A64B42] scale-125"
                        : "bg-white/70 hover:bg-white"
                    }`}
                    aria-label={`Go to image ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3 mt-4">
              {images.map((img, i) => (
                <img
                  key={img}
                  src={`/${img}`}
                  alt=""
                  onClick={() => setActiveIndex(i)}
                  className={`rounded-xl cursor-pointer w-[100px] h-[100px] object-cover border-2 transition-all ${
                    activeIndex === i
                      ? "border-[#A64B42] scale-105"
                      : "border-transparent hover:border-[#A64B42]/50"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Details column */}
          <div className="flex flex-col justify-center">
            {/* Category */}
            <p className="font-quicksand text-[#A64B42] tracking-[0.35em] text-xs uppercase">
              ✦ {product.category} ✦
            </p>

            {/* Name */}
            <h1 className="font-lora text-3xl md:text-4xl font-black text-[#2B1D1A] mt-2 leading-tight">
              {product.name}
            </h1>

            {/* Price + stock badge */}
            <div className="flex items-center gap-4 mt-4 flex-wrap">
              <p className="font-nunito text-3xl font-bold text-[#A64B42]">
                Rs. {product.price}
              </p>
              {product.available ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700 border border-green-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  In Stock
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700 border border-red-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                  Out of Stock
                </span>
              )}
            </div>

            {/* Divider */}
            <div className="mt-6 border-t border-[#D4C7A9]"></div>

            {/* Description */}
            <p className="font-quicksand text-[#2B1D1A]/70 mt-6 leading-relaxed">
              {product.description}
            </p>

            {/* Trust lines */}
            <div className="mt-6 space-y-1.5">
              <p className="font-quicksand text-sm text-[#6E5C50]">
                🧶 Handmade with love by Shrestha Crochet
              </p>
              <p className="font-quicksand text-sm text-[#6E5C50]">
                ✦ Made to order — ships in 3–5 days
              </p>
            </div>

            {/* CTA */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-8 px-8 py-3 text-white text-lg font-bold rounded-xl shadow-xl
                transition-all duration-300 w-fit inline-flex items-center gap-2
                ${
                  product.available
                    ? "bg-[#A64B42] hover:bg-[#8B3D35] hover:scale-105 cursor-pointer"
                    : "bg-gray-400 cursor-not-allowed opacity-70 pointer-events-none"
                }`}
            >
              {product.available ? "Order Now →" : "Out of Stock"}
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}