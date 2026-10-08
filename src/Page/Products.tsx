
import { products } from "../data/Products";
import { ProductCard } from "../component/ProductCard";
import { Navbar } from "../component/Navbar";
import { Footer } from "./Footer";

export default function Products() {
  return (
    <>
      <Navbar />
      <div className="pt-30 ml-30 mr-20 mb-20 grid grid-cols-[repeat(auto-fit,minmax(20rem,1fr))] gap-6">
        {products.map((items) => (
          <ProductCard key={items.id} product={items}/>
        ))}
      </div>
      <Footer />
    </>
  );
}
