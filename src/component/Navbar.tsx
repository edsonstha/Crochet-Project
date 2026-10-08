import { useEffect, useState } from "react";
import "./css/Navbar.css";
import { Link } from "react-router-dom";
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    onScroll(); // check on mount
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      className={`flex sticky top-0 justify-between z-50 transition-all duration-300 ${
        scrolled ? "bg-[#ece8e1] shadow-md" : "bg-transparent"
      }`}
    >
      <Link to="/#home">
        <div className="flex items-center pl-8 ml-2 pt-1 cursor-pointer group">
          <img
            src="/logo.png"
            alt="Shrestha Crochet logo"
            className="
      w-14 h-14
      object-contain
      transition-transform duration-300
      group-hover:scale-105
    "
          />

          <div className="ml-2 flex flex-col justify-center leading-none">
            <p
              className="
        font-lora
        text-[22px]
        font-medium
        italic
        tracking-wide
        text-[#2B1D1A]
        transition-all duration-300
        group-hover:text-[#A64B42]
      "
            >
              𝒮𝒽𝓇𝑒𝓈𝓉𝒽𝒶
            </p>

            <p
              className="
        font-quicksand
        text-[9px]
        font-bold
        tracking-[0.38em]
        text-[#A64B42]
        mt-1
        ml-0.5
      "
            >
              CROCHET
            </p>
          </div>
        </div>
      </Link>
      <div className="mr-15">
        <ul className="flex">
          <Link to="/#home">
            <li className="list">Home</li>
          </Link>
          <Link to="/products">
            <li className="list">Product </li>
          </Link>
          <Link to="/About">
            <li className="list">About</li>
          </Link>
          <Link to="/Social">
            <li className="list">Social</li>
          </Link>
        </ul>
      </div>
    </div>
  );
}
