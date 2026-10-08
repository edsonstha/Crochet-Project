import "./css/Navbar.css";
import { Link } from "react-router-dom";
export function Navbar() {
  return (
    <div
      className="flex bg-[#ece8e1] mt-2 ml-30 mr-40 rounded-xl justify-between
  lg:min-w-316 fixed z-50"
    >
      <Link to="/#home">
        <div
          className="flex pl-6 font-serif 
        font-semibold text-xl cursor-pointer"
        >
          <img src="/logo.png" alt="logo" width={60} height={50} />
          <p className="mt-6 ml-2 font-lora">Cozy Knots</p>
        </div>
      </Link>

      <div className="mr-10">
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
