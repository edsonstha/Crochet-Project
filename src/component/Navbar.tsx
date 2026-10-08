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
  }, [])
  return (
    <div
      className={`flex sticky top-0 justify-between z-50 transition-all duration-300 ${
        scrolled ? "bg-[#ece8e1] shadow-md" : "bg-transparent"
      }`}
    >
      {" "}
      <Link to="/#home">
        <div
          className="flex pl-6 font-serif ml-2 
        font-semibold text-xl cursor-pointer"
        >
          <img src="/logo.png" alt="logo" width={60} height={50} />
          <p className="mt-6 ml-2 font-lora">Cozy Knots</p>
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
