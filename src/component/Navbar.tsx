import { useEffect, useState } from "react";
import "./css/Navbar.css";
import { Link } from "react-router-dom";
import { scrollToTop } from "./utils/scrollTop";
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
      className={`sticky top-0 z-50 flex w-full flex-col gap-2 px-3 py-2 transition-all duration-300 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5 lg:px-8 ${
        scrolled ? "bg-[#ece8e1] shadow-md" : "bg-transparent"
      }`}
    >
      <Link
        to="/#home"
        className="min-w-0 shrink-0"
        onClick={() => scrollToTop(900)}
      >
        <div className="flex min-w-0 items-center cursor-pointer group">
          <img
            src="/logo.png"
            alt="Shrestha Crochet logo"
            className="
      w-11 h-11 sm:w-12 sm:h-12 lg:w-14 lg:h-14
      object-contain
      transition-transform duration-300
      group-hover:scale-105"
          />

          <div className="ml-2 flex flex-col justify-center leading-none">
            <p
              className="
        font-lora
        text-[18px] sm:text-[20px] lg:text-[22px]
        font-medium
        italic
        tracking-wide
        text-[#2B1D1A]
        transition-all duration-300
        group-hover:text-[#A64B42]"
            >
              𝒮𝒽𝓇𝑒𝓈𝓉𝒽𝒶
            </p>

            <p
              className="
        font-quicksand
        text-[8px] sm:text-[9px]
        font-bold
        tracking-[0.28em] sm:tracking-[0.38em]
        text-[#A64B42]
        mt-1
        ml-0.5"
              onClick={() => scrollToTop(900)}
            >
              CROCHET
            </p>
          </div>
        </div>
      </Link>
      <div className="w-full sm:w-auto">
        <ul className="flex w-full flex-wrap items-center justify-center gap-1 sm:justify-end sm:gap-0">
          <Link to="/#home">
            <li className="list" onClick={() => scrollToTop(900)}>
              Home
            </li>
          </Link>
          <Link to="/products">
            <li className="list" onClick={() => scrollToTop(900)}>
              Product{" "}
            </li>
          </Link>
          <Link to="/About">
            <li className="list" onClick={() => scrollToTop(900)}>
              About
            </li>
          </Link>
          <Link to="/Social">
            <li className="list" onClick={() => scrollToTop(900)}>
              Social
            </li>
          </Link>
        </ul>
      </div>
    </div>
  );
}
