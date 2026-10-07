import { Navbar } from "./Navbar";
import { products } from "../data/Products";
import "./Home.css";

export function Home() {
  return (
    <>
      <div className="bg-[url('/BG-IMG.jpg')] bg-cover h-199" id="home">
        <Navbar />
        <section className="pl-35 relative top-80 h-110">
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

        <h1 className="text-center text-4xl font-black">Featured</h1>

        <section
          id="products"
          className="mt-85 ml-30 mr-20 mb-10 grid grid-cols-[repeat(auto-fit,minmax(20rem,1fr))] gap-6"
        >
          {products.slice(0,5).map((items: any) => (
            <div
              className="rounded-xl p-2 bg-card cursor-pointer shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              key={items.id}
            >
              <img
                src={`/${items.src}`}
                alt={items.name}
                className="m-4 rounded-xl w-[calc(100%-2rem)] h-64 object-cover"
              />
              <div className="px-4 pb-4">
                <h3 className="font-lora text-xl font-bold text-[#2B1D1A]">
                  {items.name}
                </h3>
                <p className="font-quicksand text-sm text-[#2B1D1A]/60 mt-1 line-clamp-2">
                  {items.description}
                </p>
                <p className="font-nunito text-lg font-bold text-[#A64B42] mt-3">
                  Rs. {items.price}
                </p>
              </div>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
