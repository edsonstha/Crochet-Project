import "./Navbar.css";
export function Navbar() {
  return (
    <div
      className="flex bg-[#ece8e1] mt-2 ml-30 mr-40 rounded-xl justify-between
  lg:min-w-316 fixed z-50"
    >
      <a href="/#home">
        <div
          className="flex pl-6 font-serif 
        font-semibold text-xl cursor-pointer"
        >
          <img src="/logo.png" alt="logo" width={60} height={50} />
          <p className="mt-6 ml-2 font-lora">Cozy Knots</p>
        </div>
      </a>

      <div className="mr-10">
        <ul className="flex">
          <a href="/#home">
            <li className="list">Home</li>
          </a>
          <a href="/#products">
            <li className="list">Product </li>
          </a>
          <a href="/About">
            <li className="list">About</li>
          </a>
          <a href="/Social">
            <li className="list">Social</li>
          </a>
        </ul>
      </div>
    </div>
  );
}
