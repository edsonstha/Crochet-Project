import { useParams, useNavigate } from "react-router-dom";
import { getProducts } from "../services/productService";
import type { Product } from "../data/Products";
import { Navbar } from "../component/Navbar";
import { useState, useEffect } from "react";
import { Footer } from "./Footer";
import { ProductCard } from "../component/ProductCard";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeIndex, setActiveIndex] = useState(0);

  const product = products.find((p) => p.id === id);

  useEffect(() => {
    async function loadProducts() {
      try {
        setError("");
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error(error);
        setError("Unable to load this product. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);
  useEffect(() => {
    setActiveIndex(0);
  }, [product?.id]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF7F2]">
        <Navbar />
        <p className="pt-24 text-center">Loading product...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#FAF7F2]">
        <Navbar />
        <p className="pt-24 text-center text-red-600">{error}</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#FAF7F2]">
        <Navbar />
        <div className="px-4 pt-24 text-center">
          <h1 className="text-2xl font-bold text-[#2B1D1A]">
            Product not found
          </h1>
          <p className="mt-2 text-[#6E5C50]">
            This product may have been removed or the link may be incorrect.
          </p>
          <button
            onClick={() => navigate("/products")}
            className="mt-5 rounded-lg bg-[#A64B42] px-5 py-3 font-bold text-white hover:bg-[#8B3D35]"
          >
            Back to Products
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const SITE_URL = "https://shrestha-crochet.vercel.app";

  const getImagePath = (imagePath: string) => {
    if (!imagePath) return "";

    // Cloudinary images are already complete URLs.
    if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) {
      return imagePath;
    }

    // Local images use paths from the public folder.
    return imagePath.startsWith("/") ? imagePath : `/${imagePath}`;
  };

  const rawImagePath = product.src ?? "";
  const cleanImagePath = getImagePath(rawImagePath);
  const fullImageUrl = rawImagePath.startsWith("http://") || rawImagePath.startsWith("https://")
    ? rawImagePath
    : `${SITE_URL}${cleanImagePath}`;
  const productPageUrl = `${SITE_URL}/product/${product.id}`;

  const phone = "9779843114156";

  const orderMessage = `Hello! 👋 I would like to place an order.

*Product:* ${product.name}
*Price:* Rs. ${product.price}
*Category:* ${product.category}

*Product Link:* ${productPageUrl}
*Product Image:* ${fullImageUrl}

Please let me know if this product is available. Thank you! 😊`;

  const encodedMsg = encodeURIComponent(orderMessage);
  const whatsappUrl = `https://wa.me/${phone}?text=${encodedMsg}`;

  const images: string[] = [product.src ?? "", product.sec ?? ""].filter(
    Boolean,
  );

  const prev = () =>
    setActiveIndex((i) => (i - 1 + images.length) % images.length);

  const next = () => setActiveIndex((i) => (i + 1) % images.length);

  const soldOut = product.available === false;

  return (
    <div className="min-h-screen text-[#2B1D1A]">
      <Navbar />

      <section className="px-3 pt-6 pb-8 sm:px-6 sm:pt-8 sm:pb-16 md:pt-10 md:pb-10 lg:px-8 lg:pb-18">
        <div className="max-w-5xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="group flex items-center gap-2 mb-6 sm:mb-8
              text-xs sm:text-sm font-bold text-[#6E5C50]
              hover:text-[#A64B42]
              transition-all duration-200 cursor-pointer"
          >
            <span
              className="flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7
                text-sm sm:text-base
                rounded-full border border-[#D4C7A9]
                bg-white
                group-hover:border-[#A64B42]
                group-hover:bg-[#A64B42]
                group-hover:text-white
                transition-all duration-200"
            >
              <p className="mb-1">←</p>
            </span>
            Back
          </button>

          <div
            className="grid grid-cols-1 lg:grid-cols-2
              gap-6 sm:gap-8 lg:gap-12 xl:gap-16
              bg-[#d3cbbd]
              rounded-2xl sm:rounded-3xl
              p-3 sm:p-5 md:p-7 lg:p-10
              border border-[#E6DED2]
              shadow-[0_15px_50px_rgba(67,45,35,0.08)]"
          >
            <div>
              <div
                className="relative overflow-hidden rounded-xl sm:rounded-2xl
                  bg-[#F1ECE5]
                  border border-[#E6DED2]"
              >
                <img
                  src={getImagePath(images[activeIndex])}
                  alt={product.name}
                  className="w-full
                    h-[240px] min-[370px]:h-[290px]
                    sm:h-[390px] md:h-[460px]
                    lg:h-[480px] xl:h-[500px]
                    object-cover
                    transition-transform duration-700
                    hover:scale-105"
                />

                {images.length > 1 && (
                  <div
                    className="absolute top-3 right-3 sm:top-4 sm:right-4
                      bg-black/50 backdrop-blur-sm
                      text-white text-[10px] sm:text-xs font-semibold
                      px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full"
                  >
                    {activeIndex + 1} / {images.length}
                  </div>
                )}

                {images.length > 1 && (
                  <button
                    onClick={prev}
                    className="absolute left-2 sm:left-3 md:left-4 top-1/2
                      -translate-y-1/2
                      w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11
                      rounded-full
                      bg-white/90 backdrop-blur-sm
                      text-[#A64B42] text-xl sm:text-2xl
                      shadow-lg
                      hover:bg-[#A64B42] hover:text-white hover:scale-105
                      transition-all duration-200
                      cursor-pointer"
                    aria-label="Previous image"
                  >
                    ‹
                  </button>
                )}

                {images.length > 1 && (
                  <button
                    onClick={next}
                    className="absolute right-2 sm:right-3 md:right-4 top-1/2
                      -translate-y-1/2
                      w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11
                      rounded-full
                      bg-white/90 backdrop-blur-sm
                      text-[#A64B42] text-xl sm:text-2xl
                      shadow-lg
                      hover:bg-[#A64B42] hover:text-white hover:scale-105
                      transition-all duration-200
                      cursor-pointer"
                    aria-label="Next image"
                  >
                    ›
                  </button>
                )}

                {images.length > 1 && (
                  <div
                    className="absolute bottom-3 sm:bottom-4 left-1/2
                      -translate-x-1/2
                      flex gap-1.5 sm:gap-2
                      bg-black/30 backdrop-blur-sm
                      px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-full"
                  >
                    {images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveIndex(i)}
                        className={`h-1.5 sm:h-2 rounded-full cursor-pointer
                          transition-all duration-300 ${
                            activeIndex === i
                              ? "w-5 sm:w-6 bg-white"
                              : "w-1.5 sm:w-2 bg-white/60 hover:bg-white"
                          }`}
                        aria-label={`Go to image ${i + 1}`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {images.length > 1 && (
                <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-4 overflow-x-auto p-1">
                  {images.map((img, i) => (
                    <button
                      key={img}
                      onClick={() => setActiveIndex(i)}
                      className={`shrink-0 rounded-lg sm:rounded-xl overflow-hidden
                        border-2 transition-all duration-200
                        ${
                          activeIndex === i
                            ? "border-[#A64B42] shadow-md scale-105"
                            : "border-transparent hover:border-[#D4C7A9]"
                        }`}
                    >
                      <img
                        src={getImagePath(img)}
                        alt={`${product.name} ${i + 1}`}
                        className="h-14 w-14 min-[390px]:h-16 min-[390px]:w-16
                          sm:h-18 sm:w-18 md:h-20 md:w-20
                          object-cover cursor-pointer"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-3">
                <span className="h-px w-6 sm:w-8 bg-[#A64B42]" />
                <p
                  className="font-quicksand
                    text-[#A64B42]
                    tracking-[0.2em] sm:tracking-[0.25em]
                    text-[10px] sm:text-xs
                    uppercase font-bold"
                >
                  {product.category}
                </p>
              </div>

              <h1
                className="font-lora
                  text-xl min-[390px]:text-2xl
                  sm:text-3xl md:text-4xl lg:text-5xl
                  font-black
                  text-[#2B1D1A]
                  mt-3 sm:mt-4
                  leading-[1.15] sm:leading-[1.1]"
              >
                {product.name}
              </h1>

              <div className="flex items-center gap-3 sm:gap-4 mt-5 sm:mt-6 flex-wrap">
                <p
                  className="font-nunito
                    text-xl min-[390px]:text-2xl
                    sm:text-3xl
                    font-extrabold
                    text-[#A64B42]"
                >
                  Rs. {product.price}
                </p>

                {soldOut ? (
                  <span
                    className="inline-flex items-center gap-2
                      px-3 py-1 sm:px-4 sm:py-1.5
                      rounded-full
                      text-[10px] sm:text-xs font-bold
                      bg-red-50 text-red-700
                      border border-red-200"
                  >
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-red-500" />
                    Out of Stock
                  </span>
                ) : (
                  <span
                    className="inline-flex items-center gap-2
                      px-3 py-1 sm:px-4 sm:py-1.5
                      rounded-full
                      text-[10px] sm:text-xs font-bold
                      bg-green-50 text-green-700
                      border border-green-200"
                  >
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-green-500" />
                    In Stock
                  </span>
                )}
              </div>

              <div className="h-px bg-[#E6DED2] my-5 sm:my-7" />

              <div>
                <p
                  className="font-quicksand
                    text-xs sm:text-sm
                    font-bold
                    text-[#6E5C50]
                    uppercase tracking-wider
                    mb-2 sm:mb-3"
                >
                  About this product
                </p>

                <p
                  className="font-quicksand
                    text-[#2B1D1A]/70
                    leading-6 sm:leading-7
                    text-sm sm:text-[15px]"
                >
                  {product.description}
                </p>
              </div>

              <div
                className="mt-5 sm:mt-7
                  bg-[#FAF7F2]
                  border border-[#E6DED2]
                  rounded-xl sm:rounded-2xl
                  p-3.5 sm:p-4 md:p-5
                  space-y-2.5 sm:space-y-3"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="flex items-center justify-center
                      w-7 h-7 sm:w-8 sm:h-8
                      text-sm sm:text-base
                      rounded-full
                      bg-[#A64B42]/10 shrink-0"
                  >
                    🧶
                  </span>
                  <p className="font-quicksand text-xs sm:text-sm text-[#6E5C50]">
                    Handmade with love by Shrestha
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className="flex items-center justify-center
                      w-7 h-7 sm:w-8 sm:h-8
                      text-sm sm:text-base
                      rounded-full
                      bg-[#A64B42]/10 shrink-0"
                  >
                    ✦
                  </span>
                  <p className="font-quicksand text-xs sm:text-sm text-[#6E5C50]">
                    Made to order — ships in 3–5 days
                  </p>
                </div>
              </div>

              {soldOut ? (
                <button
                  disabled
                  className="mt-5 sm:mt-7
                    w-full
                    px-6 sm:px-8
                    py-3.5 sm:py-4
                    bg-gray-300 text-gray-600
                    text-sm sm:text-base font-bold
                    rounded-xl
                    cursor-not-allowed"
                >
                  Currently Unavailable
                </button>
              ) : (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group
                    mt-5 sm:mt-7
                    w-full
                    px-6 sm:px-8
                    py-3.5 sm:py-4
                    bg-[#A64B42] text-white
                    text-sm sm:text-base font-bold
                    rounded-xl
                    hover:bg-[#8B3D35] hover:-translate-y-0.5
                    transition-all duration-300
                    shadow-[0_8px_25px_rgba(166,75,66,0.25)]
                    hover:shadow-[0_12px_30px_rgba(166,75,66,0.35)]
                    inline-flex items-center justify-center gap-2 sm:gap-3"
                >
                  <span className="text-lg sm:text-xl">💬</span>
                  <span>Order on WhatsApp</span>
                  <span className="group-hover:translate-x-1 transition-transform duration-200">
                    →
                  </span>
                </a>
              )}

              {!soldOut && (
                <p
                  className="text-center
                    text-[10px] sm:text-xs
                    text-[#8A7A70]
                    font-quicksand
                    mt-2.5 sm:mt-3"
                >
                  You'll be redirected to WhatsApp to confirm your order.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section
          className="px-3 pt-4 pb-16
            sm:px-6 sm:pt-6 sm:pb-20
            md:pt-8
            lg:px-8 lg:pb-24"
        >
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col gap-2 mb-2 sm:mb-8">
              <div className="flex items-center gap-3">
                <span className="h-px w-6 sm:w-8 bg-[#A64B42]" />
                <p
                  className="font-quicksand text-[#A64B42]
                    tracking-[0.2em] sm:tracking-[0.25em]
                    text-[10px] sm:text-xs
                    uppercase font-bold"
                >
                  More from {product.category}
                </p>
              </div>

              <div className="flex items-end justify-between gap-4">
                <h2
                  className="font-lora
                    text-xl sm:text-2xl md:text-3xl lg:text-4xl
                    font-black text-[#2B1D1A]
                    leading-tight"
                >
                  You may also like
                </h2>

                <span
                  className="hidden sm:block
                    font-quicksand
                    text-xs
                    text-[#8A7A70]
                    tracking-wider
                    whitespace-nowrap
                    shrink-0
                    mr-10"
                >
                  {relatedProducts.length}
                  {relatedProducts.length === 1 ? "item" : "items"}
                </span>
              </div>
            </div>

            <div
              className="grid
                grid-cols-2
                sm:grid-cols-2
                md:grid-cols-3
                lg:grid-cols-4
                gap-3 sm:gap-4 md:gap-5"
            >
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
