import { Link } from "react-router-dom";
import type { Product } from "../data/Products";

export function ProductCard({ product }: { product: Product }) {
  const soldOut = product.available === false;

  return (
    <Link
      to={`/product/${product.id}`}
      className="group rounded-xl p-3 bg-card border border-[#D4C7A9] cursor-pointer shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 block"
    >
      {/* Image wrapper */}
    <div className="relative">
  <img
    src={product.src}
    alt={product.name}
    className="m-4 rounded-xl w-[calc(100%-2rem)] h-70 object-cover transition-transform duration-500 group-hover:scale-101"
    onError={(e) => {
      (e.currentTarget as HTMLImageElement).style.display = "none";
    }}
  />

  {/* Category pill */}
  <span className="absolute top-7 left-7 bg-white/90 backdrop-blur-sm text-[#A64B42] text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
    {product.category}
  </span>

  {/* Sold Out overlay */}
  {soldOut && (
    <div className="absolute top-0 h-70 inset-4 bg-black/45 flex items-center justify-center rounded-xl">
      <span className="text-white font-lora font-bold text-lg tracking-wide">
        Sold Out
      </span>
    </div>
  )}
</div>

      <div className="px-1 pt-4 pb-1">
        <h3 className="font-lora text-lg font-black text-[#2B1D1A]">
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