import "./Navbar.css";
export function Navbar() {
  return (
    <div className="flex bg-[#FAF6F0] mt-4 ml-30 mr-30 rounded-xl justify-between
    lg:min-w-7xl fixed">
      <div className="flex pl-6 font-serif 
      font-semibold text-xl"> 
      <img src="./public/logo.png" alt="logo" width={60} height={50}/> 
      <p className="mt-6 ml-2 font-lora">Cozy Knots</p>
      </div>

      <div className="mr-10">
        <ul className="flex">
          <li className="list">
            <a href="#">Home</a>
          </li>
          <li className="list">
            <a href="#">Product</a>
          </li>
          <li className="list">
            <a href="#">About</a>
          </li>
          <li className="list">
            <a href="#">Social</a>
          </li>
        </ul>
      </div>
    </div>
  );
}
