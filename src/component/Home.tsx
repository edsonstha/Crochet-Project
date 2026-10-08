import { Navbar } from "./Navbar";
import { products } from "../data/Products";
import { Footer } from "../Page/Footer";
import { ProductCard } from "./ProductCard";
import "./css/Home.css";

export function Home() {
  return (
    <div id="home" className="relative">
      <Navbar />
      <img
        src="/bg-image.png"
        alt="image"
        width={1200}
        className="absolute top-15 right-0"
      />
      <section className="relative pl-35 pt-90 pb-40">
        <p className="font-quicksand text-[#A64B42] tracking-[0.35em] text-sm uppercase mb-3">
          ✦ Handmade Crochet ✦
        </p>

        <p className="text-6xl font-recoleta font-bold leading-tight">
          Handmade with Love,
        </p>
        <p className="text-5xl font-nunito mt-1">One Stitch at a Time</p>

        <p className="font-quicksand text-xl text-[#2B1D1A]/70 mt-5 max-w-md">
          Toys · Bags · Dolls · Clothing · Rattles & Teethers
        </p>

        <button
          className="text-white text-xl font-bold cursor-pointer
      mt-6 px-8 py-3 bg-[#A64B42] rounded-xl
      hover:bg-[#8B3D35] hover:scale-105
      transition-all duration-300 shadow-2xl"
        >
          Shop Now →
        </button>
      </section>

      <div className="relative pt-20 pb-40 bg-linear-to-b from-[#E8DFC9] to-[#EFE4CE]">
        {" "}
        <h1 className="text-center text-4xl font-black">Featured</h1>
        <section
          id="products"
          className="mt-10 ml-30 mr-20 mb-20 grid grid-cols-[repeat(auto-fit,minmax(20rem,1fr))] gap-6"
        >
          {products
            .slice()
            .sort(() => Math.random() - 0.5) 
            .slice(0, 5) 
            .map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
        </section>
      </div>
      <Footer />
    </div>
  );
}
