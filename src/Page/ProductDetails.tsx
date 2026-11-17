import { useParams, Link, useNavigate } from "react-router-dom";
import { Navbar } from "../component/Navbar";
import { useState, useEffect, useMemo, useCallback } from "react";
import { Footer } from "./Footer";
import { ProductCard } from "../component/ProductCard";
import { getProductById, getRelatedProducts } from "../services/productService";
import type { Product } from "../data/Products";
import { AdminDetail } from "../component/utils/AdminDetail";

/** Cloudinary/Firebase download URLs are used as-is; legacy paths get a leading slash. */
function getImagePath(imagePath?: string): string {
  if (!imagePath) return "";
  if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) {
    return imagePath;
  }

  return imagePath.startsWith("/") ? imagePath : `/${imagePath}`;
}

/** Check if a string looks like a valid image URL or path. */
function isValidImagePath(path: string): boolean {
  const trimmed = path.trim();
  if (!trimmed) return false;

  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return true;
  }

  if (trimmed.startsWith("/")) {
    return true;
  }

  return false;
}

const SITE_URL = "https://shrestha-crochet.vercel.app";
// const PHONE = "9779709155188";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(() => Boolean(id));
  const [error, setError] = useState("");

  // ===== Thank-you toast state =====
  const [thanked, setThanked] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);

  useEffect(() => {
    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    let unmountTimer: ReturnType<typeof setTimeout> | undefined;

    const checkPendingOrder = () => {
      // Only show the toast when the website is active again.
      if (document.visibilityState !== "visible") return;

      const storedValue = window.localStorage.getItem("crochet-thanked");
      if (!storedValue) return;

      const pendingAt = Number(storedValue);
      if (!Number.isFinite(pendingAt) || pendingAt <= 0) {
        window.localStorage.removeItem("crochet-thanked");
        return;
      }

      // Avoid showing the toast immediately on the same click.
      if (Date.now() - pendingAt < 1500) return;

      // Remove the flag first so the toast is shown only once.
      window.localStorage.removeItem("crochet-thanked");

      setThanked(true);
      setToastVisible(true);

      if (hideTimer) clearTimeout(hideTimer);
      if (unmountTimer) clearTimeout(unmountTimer);

      hideTimer = setTimeout(() => {
        setToastVisible(false);
      }, 5000);

      unmountTimer = setTimeout(() => {
        setThanked(false);
      }, 5600);
    };

    // Check on mount as well. This handles mobile browsers that restore
    // the page after React has already missed the initial pageshow event.
    checkPendingOrder();

    // Some mobile browsers do not reliably fire focus/pageshow in every
    // app-switching situation, so check periodically while the page is active.
    const pollTimer = window.setInterval(checkPendingOrder, 1000);

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        checkPendingOrder();
      }
    };

    window.addEventListener("focus", checkPendingOrder);
    window.addEventListener("pageshow", checkPendingOrder);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.clearInterval(pollTimer);
      window.removeEventListener("focus", checkPendingOrder);
      window.removeEventListener("pageshow", checkPendingOrder);
      document.removeEventListener("visibilitychange", handleVisibilityChange);

      if (hideTimer) clearTimeout(hideTimer);
      if (unmountTimer) clearTimeout(unmountTimer);
    };
  }, []);

  const dismissToast = useCallback(() => {
    setToastVisible(false);
    setTimeout(() => setThanked(false), 600);
  }, []);

  // Escape key closes the toast
  useEffect(() => {
    if (!thanked) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismissToast();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [thanked, dismissToast]);

  // ===== Load product + related =====
  useEffect(() => {
    if (!id) return;

    let active = true;

    async function loadProduct(productId: string) {
      setLoading(true);
      setError("");

      try {
        const found = await getProductById(productId);

        if (!active) return;

        setProduct(found);

        if (found) {
          try {
            const related = await getRelatedProducts(found.category, found.id);
            if (active) setRelatedProducts(related);
          } catch (relatedError) {
            console.error(
              "[productDetails] related products failed:",
              relatedError,
            );
            if (active) setRelatedProducts([]);
          }
        } else {
          setRelatedProducts([]);
        }
      } catch (loadError) {
        console.error("[productDetails] failed to load product:", loadError);

        if (!active) return;

        setProduct(null);
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load this product. Please try again.",
        );
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadProduct(id);

    return () => {
      active = false;
    };
  }, [id]);

  // Build cleaned, deduplicated image paths
  const images = useMemo((): string[] => {
    if (!product) return [];

    const candidates = [product.src, product.sec]
      .filter((p): p is string => Boolean(p))
      .filter((p) => isValidImagePath(p));

    return [...new Set(candidates)];
  }, [product?.src, product?.sec]);

  // Reset active index when product or its image list changes.
  useEffect(() => {
    setActiveIndex(0);
    setImageErrors(new Set());
  }, [product?.id, images.length]);

  // Clamp activeIndex to valid range whenever images changes.
  useEffect(() => {
    if (images.length > 0 && activeIndex >= images.length) {
      setActiveIndex(images.length - 1);
    }
  }, [images.length, activeIndex]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  // Navigation callbacks
  const prev = useCallback(
    () => setActiveIndex((i) => (i - 1 + images.length) % images.length),
    [images.length],
  );

  const next = useCallback(
    () => setActiveIndex((i) => (i + 1) % images.length),
    [images.length],
  );

  const handleMainImageError = useCallback((index: number) => {
    setImageErrors((prev) => new Set(prev).add(index));
  }, []);

  const handleThumbnailError = useCallback((index: number) => {
    setImageErrors((prev) => new Set(prev).add(index));
  }, []);

  const soldOut = product?.available === false;

  const currentImageValid = images.length > 0 && !imageErrors.has(activeIndex);

  // ===== Early returns =====
  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF7F2]">
        <Navbar />
        <section className="px-4 pt-16 pb-16 text-center sm:pt-20 sm:pb-20">
          <p className="font-quicksand text-sm text-[#6E5C50]">
            Loading product...
          </p>
        </section>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#FAF7F2]">
        <Navbar />
        <section className="px-4 pt-16 pb-16 text-center sm:pt-20 sm:pb-20">
          <p className="font-lora text-2xl font-black text-[#2B1D1A] sm:text-3xl">
            Something went wrong
          </p>
          <p className="mx-auto mt-3 max-w-md font-quicksand text-sm text-[#6E5C50]">
            {error}
          </p>
          <Link
            to="/products"
            className="mt-5 inline-block text-sm text-[#A64B42] font-semibold hover:underline"
          >
            ← Browse all products
          </Link>
        </section>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#FAF7F2]">
        <Navbar />

        <section className="px-4 sm:px-6 pt-16 pb-16 sm:pt-20 sm:pb-20 text-center">
          <p className="font-lora text-2xl sm:text-3xl font-black text-[#2B1D1A]">
            Product Not Found
          </p>

          <Link
            to="/"
            className="inline-block mt-5 text-sm sm:text-base text-[#A64B42] font-semibold hover:underline"
          >
            ← Back to Home
          </Link>
        </section>
      </div>
    );
  }

  // ===== WhatsApp order link =====
  const primaryImageUrl = getImagePath(product.src);
  const fullImageUrl = primaryImageUrl.startsWith("http")
    ? primaryImageUrl
    : `${SITE_URL}${primaryImageUrl}`;
  const productPageUrl = `${SITE_URL}/product/${product.id}`;
  const orderMessage = `Hello! 👋 I would like to place an order.

*Product:* ${product.name}
*Price:* Rs. ${product.price}
*Category:* ${product.category}

*Product Link:* ${productPageUrl}
*Product Image:* ${fullImageUrl}

Please let me know if this product is available. Thank you! 😊`;
  const whatsappUrl = `https://wa.me/${AdminDetail.phone}?text=${encodeURIComponent(orderMessage)}`;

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

          {thanked && (
            <div
              role="status"
              aria-live="polite"
              className={`fixed bottom-5 right-5 z-50 max-w-[calc(100vw-2.5rem)] sm:max-w-sm
                transition-all duration-500 ease-out
                ${
                  toastVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0 pointer-events-none"
                }`}
            >
              <div
                className="flex items-start gap-3 rounded-2xl border border-green-200 bg-white
                  px-4 py-3.5 shadow-[0_12px_40px_rgba(43,29,26,0.18)]
                  sm:px-5 sm:py-4"
              >
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center
                    rounded-full bg-green-100 text-lg"
                >
                  🧶
                </span>

                <div className="flex-1 pt-0.5">
                  <p className="font-quicksand text-sm font-bold text-[#2B1D1A]">
                    Thanks for your order!
                  </p>
                  <p className="font-quicksand text-xs text-[#6E5C50] mt-0.5">
Please complete your order in WhatsApp. We'll get back to you soon.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={dismissToast}
                  aria-label="Dismiss"
                  className="shrink-0 rounded-full p-1 text-[#8A7A70]
                    hover:bg-[#FAF7F2] hover:text-[#2B1D1A]
                    transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Auto-dismiss progress bar */}
              <div className="mt-1 h-0.5 w-full overflow-hidden rounded-full bg-green-100">
                <div
                  className="h-full bg-green-400"
                  style={{
                    animation: "toast-progress 5s linear forwards",
                  }}
                />
              </div>
            </div>
          )}

          <div
            className="grid grid-cols-1 lg:grid-cols-2
              gap-5 sm:gap-8 lg:gap-12 xl:gap-16
              bg-card
              rounded-2xl sm:rounded-3xl
              p-3.5 sm:p-6 md:p-8 lg:p-10
              border border-[#D4C7A9]
              shadow-[0_12px_36px_rgba(43,29,26,0.06)]"
          >
            <div>
              <div
                className="relative overflow-hidden rounded-xl sm:rounded-2xl
                  bg-[#F1ECE5]
                  border border-[#E6DED2]"
              >
                {!currentImageValid ? (
                  <div className="flex h-[180px] w-full items-center justify-center min-[370px]:h-[220px] sm:h-[300px] md:h-[350px] lg:h-[370px] xl:h-[390px]">
                    <p className="font-quicksand text-sm text-[#8A7A70]">
                      Image unavailable
                    </p>
                  </div>
                ) : (
                  <img
                    src={getImagePath(images[activeIndex])}
                    alt={product.name}
                    onError={() => handleMainImageError(activeIndex)}
                    className="w-full
                      h-[180px] min-[370px]:h-[220px]
                      sm:h-[300px] md:h-[350px]
                      lg:h-[370px] xl:h-[390px]
                      object-cover
                      transition-transform duration-700
                      hover:scale-105"
                  />
                )}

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
                        disabled={imageErrors.has(i)}
                        className={`h-1.5 sm:h-2 rounded-full cursor-pointer
                          transition-all duration-300 ${
                            activeIndex === i
                              ? "w-5 sm:w-6 bg-white"
                              : imageErrors.has(i)
                                ? "w-1.5 sm:w-2 bg-gray-300 cursor-not-allowed"
                                : "w-1.5 sm:w-2 bg-white/60 hover:bg-white"
                          }`}
                        aria-label={`Go to image ${i + 1}`}
                        aria-disabled={imageErrors.has(i)}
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
                      disabled={imageErrors.has(i)}
                      className={`shrink-0 rounded-lg sm:rounded-xl overflow-hidden
                        border-2 transition-all duration-200
                        ${
                          activeIndex === i
                            ? "border-[#A64B42] shadow-md scale-105"
                            : imageErrors.has(i)
                              ? "border-gray-300 opacity-40 cursor-not-allowed"
                              : "border-transparent hover:border-[#D4C7A9]"
                        }`}
                      aria-disabled={imageErrors.has(i)}
                    >
                      <img
                        src={getImagePath(img)}
                        alt={`${product.name} ${i + 1}`}
                        onError={() => handleThumbnailError(i)}
                        className="h-12 w-12 min-[390px]:h-14 min-[390px]:w-14
                          sm:h-16 sm:w-16 md:h-18 md:w-18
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
                    text-sm sm:text-[15px]}"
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
  onClick={() => {
    window.localStorage.setItem(
      "crochet-thanked",
      Date.now().toString(),
    );
  }}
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
