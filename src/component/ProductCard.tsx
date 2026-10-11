import { Link } from "react-router-dom";
import { useState } from "react";
import type { Product } from "../data/Products";

function ProductImage({ product }: { product: Product }) {
  const [failed, setFailed] = useState(false);
  const imageSrc = product.src ?? "";

  if (!imageSrc || failed) {
    return (
      <div className="flex aspect-[4/3] w-full items-center justify-center rounded-xl bg-[#F1ECE5] text-xs font-quicksand text-[#8A7A70] sm:aspect-[5/4]">
        Image unavailable
      </div>
    );
  }

  return (
    <img
      src={imageSrc}
      alt={product.name}
      loading="lazy"
      onError={() => setFailed(true)}
      className="aspect-[4/3] w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-101 sm:aspect-[5/4]"
    />
  );
}

export function ProductCard({ product }: { product: Product }) {
  const soldOut = product.available === false;

  return (
    <Link
      to={`/product/${product.id}`}
      className="group flex flex-col justify-between h-full min-w-0 rounded-xl sm:rounded-2xl border border-[#D4C7A9] bg-card p-2 sm:p-3 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
    >
      {/* Image wrapper */}
      <div className="relative overflow-hidden rounded-lg sm:rounded-xl">
        <ProductImage product={product} />

        {/* Category pill */}
        <span className="absolute left-2 top-2 sm:left-3 sm:top-3 max-w-[calc(100%-1rem)] truncate rounded-full bg-white/95 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-xs font-semibold text-[#A64B42] shadow-sm backdrop-blur-xs">
          {product.category}
        </span>

        {/* Sold Out overlay */}
        {soldOut && (
          <div className="absolute inset-0 flex items-center justify-center rounded-lg sm:rounded-xl bg-black/45">
            <span className="text-white font-lora font-bold text-sm sm:text-base tracking-wide">
              Sold Out
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 justify-between px-1 pt-2.5 sm:pt-3.5 pb-0.5">
        <div>
          <h3 className="break-words font-lora text-sm sm:text-base md:text-lg font-bold text-[#2B1D1A] leading-snug line-clamp-1 group-hover:text-[#A64B42] transition-colors duration-200">
            {product.name}
          </h3>
          <p className="font-quicksand text-xs sm:text-sm text-[#2B1D1A]/70 mt-1 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>
        <p className="font-nunito text-sm sm:text-base md:text-lg font-extrabold text-[#A64B42] mt-2 sm:mt-2.5">
          Rs. {product.price}
        </p>
      </div>
    </Link>
  );
}
