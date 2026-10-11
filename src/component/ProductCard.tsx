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
      className="group block min-w-0 rounded-xl border border-[#D4C7A9] bg-card p-3 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl "
    >
      {/* Image wrapper */}
    <div className="relative">
  <ProductImage product={product} />

  {/* Category pill */}
  <span className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] truncate rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#A64B42] shadow-sm backdrop-blur-sm">
    {product.category}
  </span>

  {/* Sold Out overlay */}
  {soldOut && (
    <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-black/45">
      <span className="text-white font-lora font-bold text-lg tracking-wide">
        Sold Out
      </span>
    </div>
  )}
</div>

      <div className="px-1 pt-4 pb-1">
        <h3 className="break-words font-lora text-lg font-black text-[#2B1D1A]">
          {product.name}
        </h3>
        <p className="font-quicksand text-sm text-[#2B1D1A]/60 mt-1 line-clamp-2">
          {product.description}
        </p>
        <p className="font-nunito text-lg font-bold text-[#A64B42] mt-3">
          Rs. {product.price}
        </p>
      </div>
    </Link>
  );
}
