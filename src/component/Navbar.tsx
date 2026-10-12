import { useEffect, useState } from "react";
import "./css/Navbar.css";
import { Link } from "react-router-dom";
import { scrollToTop } from "./utils/scrollTop";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    scrollToTop(900);
  };

  return (
    <header
      className={`sticky top-0 z-50 flex w-full flex-row items-center justify-between gap-2 px-3 py-2 transition-all duration-300 sm:gap-4 sm:px-5 lg:px-8 ${
        scrolled
          ? "bg-[#ece8e1]/95 shadow-md backdrop-blur-md"
          : "bg-transparent backdrop-blur-[2px]"
      }`}
    >
      {/* Logo and Brand (Left ma baschha) */}
      <Link
        to="/#home"
        aria-label="Shrestha Crochet Home"
        onClick={closeMenu}
        className="flex min-w-0 shrink-0 items-center"
      >
        <div className="group flex min-w-0 items-center">
          <img
            src="/logo.png"
            alt="Shrestha Crochet logo"
            className="h-9 w-9 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12 lg:h-14 lg:w-14"
          />

          <div className="ml-1.5 flex flex-col justify-center leading-none sm:ml-2">
            <p className="whitespace-nowrap font-lora text-[16px] font-medium italic tracking-wide text-[#2B1D1A] transition-colors duration-300 group-hover:text-[#A64B42] sm:text-[20px] lg:text-[22px]">
              𝒮𝒽𝓇𝑒𝓈𝓉𝒽𝒶
            </p>

            <p className="ml-0.5 mt-1 whitespace-nowrap font-quicksand text-[7px] font-bold tracking-[0.2em] text-[#A64B42] sm:text-[9px] sm:tracking-[0.38em]">
              CROCHET
            </p>
          </div>
        </div>
      </Link>

      {/* Desktop and Tablet Navigation (Yesma kei change gareko chhaina) */}
      <nav className="hidden sm:block" aria-label="Main Navigation">
        <ul className="flex items-center justify-end gap-1">
          <li>
            <Link to="/#home" className="list" onClick={closeMenu}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/products" className="list" onClick={closeMenu}>
              Products
            </Link>
          </li>
          <li>
            <Link to="/About" className="list" onClick={closeMenu}>
              About
            </Link>
          </li>
          <li>
            <Link to="/Social" className="list" onClick={closeMenu}>
              Social
            </Link>
          </li>
        </ul>
      </nav>

      {/* Mobile Navigation (Bina line ko Home/Products ra Custom Hamburger) */}
      <div className="flex items-center gap-3 sm:hidden">
        <Link
          to="/#home"
          className="font-quicksand text-[15px] font-medium text-[#2B1D1A] transition-colors hover:text-[#A64B42]"
          onClick={closeMenu}
        >
          Home
        </Link>

        <Link
          to="/products"
          className="font-quicksand text-[15px] font-medium text-[#2B1D1A] transition-colors hover:text-[#A64B42]"
          onClick={closeMenu}
        >
          Products
        </Link>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-[#2B1D1A] transition-colors hover:bg-[#A64B42]/10"
        >
          {menuOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          ) : (
            /* Custom SVG: Mathi ko line 16px, tala ko line 10px */
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="4" y1="8" x2="20" y2="8" />
              <line x1="4" y1="16" x2="14" y2="16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown: About and Social */}
      {menuOpen && (
        <nav
          aria-label="Mobile Menu"
          className="absolute right-3 top-full mt-1 w-40 overflow-hidden rounded-lg border border-[#d8cbb9] bg-[#ece8e1] shadow-lg sm:hidden"
        >
          <Link
            to="/About"
            onClick={closeMenu}
            className="block px-4 py-3 font-quicksand text-sm font-semibold text-[#2B1D1A] transition-colors hover:bg-[#A64B42]/10 hover:text-[#A64B42]"
          >
            About
          </Link>

          <div className="mx-3 border-t border-[#d8cbb9]" />

          <Link
            to="/Social"
            onClick={closeMenu}
            className="block px-4 py-3 font-quicksand text-sm font-semibold text-[#2B1D1A] transition-colors hover:bg-[#A64B42]/10 hover:text-[#A64B42]"
          >
            Social
          </Link>
        </nav>
      )}
    </header>
  );
}