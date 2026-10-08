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
      <div>
        <Navbar />

        <section className="pt-40 pb-20 px-6 text-center">
          <p className="text-2xl font-black">Product Not Found</p>

          <Link to="/" className="text-[#A64B42] underline mt-40 inline-block">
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
  const productPageUrl = `${SITE_URL}/#product/${product.id}`;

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

  const prev = () => {
    setActiveIndex((i) => (i - 1 + images.length) % images.length);
  };

  const next = () => {
    setActiveIndex((i) => (i + 1) % images.length);
  };

  return (
    <div>
      <Navbar />

      <section className="pt-40 pb-28 px-6">
        <div className="flex gap-2 mb-8 max-w-6xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1 bg-[#A64B42]/10 hover:bg-[#A64B42] text-[#A64B42] hover:text-white font-bold px-5 py-2 rounded-lg transition-all duration-200 cursor-pointer text-sm"
            aria-label="Go back"
          >
            ← Back
          </button>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 rounded-2xl p-8">
          <div>
            <div className="relative overflow-hidden rounded-xl">
              <img
                src={getImagePath(images[activeIndex])}
                alt={product.name}
                className="w-full h-96 object-cover transition-transform duration-500 hover:scale-125 cursor-zoom-in"
              />

              {images.length > 1 && (
                <button
                  onClick={prev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-[#A64B42] font-bold text-2xl w-10 h-10 rounded-full shadow-md cursor-pointer flex items-center justify-center transition-all pb-1"
                  aria-label="Previous image"
                >
                  ‹
                </button>
              )}

              {images.length > 1 && (
                <button
                  onClick={next}
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-[#A64B42] font-bold text-2xl w-10 h-10 rounded-full shadow-md cursor-pointer flex items-center justify-center transition-all pb-1"
                  aria-label="Next image"
                >
                  ›
                </button>
              )}

              {images.length > 1 && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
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
              )}
            </div>

            {images.length > 1 && (
              <div className="flex gap-3 mt-4">
                {images.map((img, i) => (
                  <img
                    key={img}
                    src={getImagePath(img)}
                    alt={`${product.name} ${i + 1}`}
                    onClick={() => setActiveIndex(i)}
                    className={`rounded-xl cursor-pointer w-[100px] h-[100px] object-cover border-2 transition-all ${
                      activeIndex === i
                        ? "border-[#A64B42] scale-105"
                        : "border-transparent hover:border-[#A64B42]/50"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col justify-center">
            <p className="font-quicksand text-[#A64B42] tracking-[0.35em] text-sm uppercase">
              {product.category}
            </p>

            <h1 className="font-lora text-3xl font-black text-[#2B1D1A] mt-2">
              {product.name}
            </h1>

            <p className="font-nunito text-2xl font-bold text-[#A64B42] mt-4">
              Rs. {product.price}
            </p>

            <p className="font-quicksand text-[#2B1D1A]/70 mt-4">
              {product.description}
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 px-8 py-3 bg-[#A64B42] text-white text-xl font-bold rounded-xl hover:bg-[#8B3D35] hover:scale-105 transition-all duration-300 shadow-2xl cursor-pointer w-fit inline-block text-center"
            >
              Order on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
