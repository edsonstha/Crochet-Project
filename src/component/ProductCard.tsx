import { Link } from "react-router-dom";
import type { Product } from "../data/Products"; //this is the card intefernce
//Card detail shift to this with img, detail
export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="rounded-xl p-2 bg-card cursor-pointer shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 block"
    >
      <img
        src={`${product.src}`}
        alt={product.name}
        className="m-4 rounded-xl w-[calc(100%-2rem)] h-70 object-cover"
        onError={(e) => {
          (e.currentTarget as HTMLImageElement).style.display = "none";
        }}
      />
      <div className="px-4 pb-4">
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
