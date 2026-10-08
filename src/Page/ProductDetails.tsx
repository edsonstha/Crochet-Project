import { useParams, Link, useNavigate } from "react-router-dom";
import { products } from "../data/Products";
import { Navbar } from "../component/Navbar";
import { useState, useEffect } from "react";
import { Footer } from "./Footer";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [product?.id]);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#FAF7F2]">
        <Navbar />

        <section className="pt-20 pb-20 px-6 text-center">
          <p className="font-lora text-3xl font-black text-[#2B1D1A]">
            Product Not Found
          </p>

          <Link
            to="/"
            className="inline-block mt-5 text-[#A64B42] font-semibold hover:underline"
          >
            ← Back to Home
          </Link>
        </section>
      </div>
    );
  }

  const SITE_URL = "https://shrestha-crochet.vercel.app";

  const getImagePath = (imagePath: string) => {
    if (!imagePath) return "";
    return imagePath.startsWith("/") ? imagePath : `/${imagePath}`;
  };

  const rawImagePath = product.src ?? "";
  const cleanImagePath = getImagePath(rawImagePath);
  const fullImageUrl = `${SITE_URL}${cleanImagePath}`;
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

      <section className="px-4 pt-8 pb-16 sm:px-6 md:pt-10 md:pb-24 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="group flex items-center gap-2 mb-8
            text-sm font-bold text-[#6E5C50]
            hover:text-[#A64B42]
            transition-all duration-200 cursor-pointer"
          >
            <span
              className="flex items-center justify-center w-7 h-7
              rounded-full border border-[#D4C7A9]
              bg-white
              group-hover:border-[#A64B42]
              group-hover:bg-[#A64B42]
              group-hover:text-white
              transition-all duration-200"
            >
              ←
            </span>
            Back
          </button>
          <div
            className="grid grid-cols-1 lg:grid-cols-2
            gap-8 lg:gap-16
            bg-[#d3cbbd]
            rounded-2xl sm:rounded-3xl
            p-3 sm:p-7 lg:p-10
            border border-[#E6DED2]
            shadow-[0_15px_50px_rgba(67,45,35,0.08)]"
          >
            <div>
              <div
                className="relative overflow-hidden rounded-2xl
                bg-[#F1ECE5]
                border border-[#E6DED2]"
              >
                <img
                  src={getImagePath(images[activeIndex])}
                  alt={product.name}
                  className="w-full h-[280px] min-[390px]:h-[320px] sm:h-[450px]
                  lg:h-[500px]
                  object-cover
                  transition-transform duration-700
                  hover:scale-105"
                />

                {images.length > 1 && (
                  <div
                    className="absolute top-4 right-4
                    bg-black/50 backdrop-blur-sm
                    text-white text-xs font-semibold
                    px-3 py-1.5 rounded-full"
                  >
                    {activeIndex + 1} / {images.length}
                  </div>
                )}

                {images.length > 1 && (
                  <button
                    onClick={prev}
                    className="absolute left-2 sm:left-4 top-1/2
                    -translate-y-1/2
                    w-10 h-10 sm:w-11 sm:h-11
                    rounded-full
                    bg-white/90
                    backdrop-blur-sm
                    text-[#A64B42]
                    text-2xl
                    shadow-lg
                    hover:bg-[#A64B42]
                    hover:text-white
                    hover:scale-105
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
                    className="absolute right-2 sm:right-4 top-1/2
                    -translate-y-1/2
                    w-10 h-10 sm:w-11 sm:h-11
                    rounded-full
                    bg-white/90
                    backdrop-blur-sm
                    text-[#A64B42]
                    text-2xl
                    shadow-lg
                    hover:bg-[#A64B42]
                    hover:text-white
                    hover:scale-105
                    transition-all duration-200
                    cursor-pointer"
                    aria-label="Next image"
                  >
                    ›
                  </button>
                )}

                {images.length > 1 && (
                  <div
                    className="absolute bottom-4 left-1/2
                    -translate-x-1/2
                    flex gap-2
                    bg-black/30 backdrop-blur-sm
                    px-3 py-2 rounded-full"
                  >
                    {images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveIndex(i)}
                        className={`h-2 rounded-full cursor-pointer
                        transition-all duration-300 ${
                          activeIndex === i
                            ? "w-6 bg-white"
                            : "w-2 bg-white/60 hover:bg-white"
                        }`}
                        aria-label={`Go to image ${i + 1}`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {images.length > 1 && (
                <div className="flex gap-3 mt-4 overflow-x-auto pb-1">
                  {images.map((img, i) => (
                    <button
                      key={img}
                      onClick={() => setActiveIndex(i)}
                      className={`shrink-0 rounded-xl overflow-hidden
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
                        className="h-16 w-16 object-cover sm:h-20 sm:w-20"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#A64B42]" />

                <p
                  className="font-quicksand
                  text-[#A64B42]
                  tracking-[0.25em]
                  text-xs
                  uppercase
                  font-bold"
                >
                  {product.category}
                </p>
              </div>

              <h1
                className="font-lora
                text-2xl sm:text-4xl lg:text-5xl
                font-black
                text-[#2B1D1A]
                mt-4
                leading-[1.1]"
              >
                {product.name}
              </h1>

              <div className="flex items-center gap-4 mt-6 flex-wrap">
                <p
                  className="font-nunito
                  text-2xl sm:text-3xl
                  font-extrabold
                  text-[#A64B42]"
                >
                  Rs. {product.price}
                </p>

                {soldOut ? (
                  <span
                    className="inline-flex items-center gap-2
                    px-4 py-1.5
                    rounded-full
                    text-xs font-bold
                    bg-red-50
                    text-red-700
                    border border-red-200"
                  >
                    <span className="w-2 h-2 rounded-full bg-red-500" />
                    Out of Stock
                  </span>
                ) : (
                  <span
                    className="inline-flex items-center gap-2
                    px-4 py-1.5
                    rounded-full
                    text-xs font-bold
                    bg-green-50
                    text-green-700
                    border border-green-200"
                  >
                    <span className="w-2 h-2 rounded-full bg-green-500" />
                    In Stock
                  </span>
                )}
              </div>

              <div className="h-px bg-[#E6DED2] my-7" />

              <div>
                <p
                  className="font-quicksand
                  text-sm
                  font-bold
                  text-[#6E5C50]
                  uppercase
                  tracking-wider
                  mb-3"
                >
                  About this product
                </p>

                <p
                  className="font-quicksand
                  text-[#2B1D1A]/70
                  leading-7
                  text-[15px]"
                >
                  {product.description}
                </p>
              </div>

              <div
                className="mt-7
                bg-[#FAF7F2]
                border border-[#E6DED2]
                rounded-2xl
                p-4 sm:p-5
                space-y-3"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="flex items-center justify-center
                    w-8 h-8
                    rounded-full
                    bg-[#A64B42]/10"
                  >
                    🧶
                  </span>

                  <p className="font-quicksand text-sm text-[#6E5C50]">
                    Handmade with love by Shrestha
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className="flex items-center justify-center
                    w-8 h-8
                    rounded-full
                    bg-[#A64B42]/10"
                  >
                    ✦
                  </span>

                  <p className="font-quicksand text-sm text-[#6E5C50]">
                    Made to order — ships in 3–5 days
                  </p>
                </div>
              </div>

              {soldOut ? (
                <button
                  disabled
                  className="mt-7
                  w-full
                  px-8 py-4
                  bg-gray-300
                  text-gray-600
                  text-base
                  font-bold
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
                  mt-7
                  w-full
                  px-8 py-4
                  bg-[#A64B42]
                  text-white
                  text-base
                  font-bold
                  rounded-xl
                  hover:bg-[#8B3D35]
                  hover:-translate-y-0.5
                  transition-all duration-300
                  shadow-[0_8px_25px_rgba(166,75,66,0.25)]
                  hover:shadow-[0_12px_30px_rgba(166,75,66,0.35)]
                  inline-flex
                  items-center
                  justify-center
                  gap-3"
                >
                  <span className="text-xl">💬</span>

                  <span>Order on WhatsApp</span>

                  <span
                    className="group-hover:translate-x-1
                    transition-transform duration-200"
                  >
                    →
                  </span>
                </a>
              )}

              {!soldOut && (
                <p
                  className="text-center
                  text-xs
                  text-[#8A7A70]
                  font-quicksand
                  mt-3"
                >
                  You'll be redirected to WhatsApp to confirm your order.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
      <section>
        <p>For related Product</p>
        {product.category}
      </section>


      <Footer />
    </div>
  );
}
