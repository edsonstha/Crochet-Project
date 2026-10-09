import { Routes, Route } from "react-router-dom";
import { Home } from "./component/Home";
import { About } from "./Page/About";
import { Social } from "./Page/Social";
import { Login } from './Page/Login';
import { Signup } from "./Page/Signup";
import ProductDetails from "./Page/ProductDetails";
import Products from "./Page/Products";
import "./App.css";

function App() {
  return (
    <>
 <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/products" element={<Products />} />
  <Route path="/About" element={<About />} />
  <Route path="/Social" element={<Social />} />
  <Route path="/product/:id" element={<ProductDetails />} />
  <Route path='/login' element={<Login />}/>
  <Route path='/signup' element={<Signup />}/>
</Routes>
    </>
  );
}

export default App;
