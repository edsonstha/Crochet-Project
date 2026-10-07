import { Navbar } from "./Navbar";
import "./Home.css";

export function Home() {
  return (
    <div className="bg-[url('/BG-IMG.jpg')] bg-cover h-190">
      <Navbar />
      <section className=" pl-35 relative top-100">
        <div>
          <p className="text-5xl font-recoleta font-bold">Handmade with Love,</p>
          <p className="text-5xl font-nunito">One Stitch at a Time </p>
          <button className="text-white text-2xl font-bold cursor-pointer
          mt-3 p-4 bg-[#928e89] rounded-xl
          hover:bg-[#77746f] shadow-2xl" >Shop Now</button>
        </div>
      </section>
    </div>
  );
}
