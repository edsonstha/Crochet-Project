import { Link } from "react-router-dom";
import { products } from "../data/Products";
import { Navbar } from "../component/Navbar";
import { Footer } from './Footer';
export default function Products() {
  return (
    <>
      <Navbar />
      <div className="pt-30 ml-30 mr-20 mb-20 grid grid-cols-[repeat(auto-fit,minmax(20rem,1fr))] gap-6">
        {products.map((items) => (
          <Link
            to={`/product/${items.id}`}
            className="rounded-xl p-2 bg-card cursor-pointer shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 block"
          >
            <img
              src={`${items.src}`}
              alt={items.name}
              className="m-4 rounded-xl w-[calc(100%-2rem)] h-70 object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
            <div className="px-4 pb-4">
              <h3 className="font-lora text-lg font-black text-[#2B1D1A]">
                {items.name}
              </h3>
              <p className="font-quicksand text-sm text-[#2B1D1A]/60 mt-1 line-clamp-2">
                {items.description}
              </p>
              <p className="font-nunito text-lg font-bold text-[#A64B42] mt-3">
                Rs. {items.price}
              </p>
            </div>
          </Link>
        ))}
      </div>
        <Footer />
    </>
  );
}
