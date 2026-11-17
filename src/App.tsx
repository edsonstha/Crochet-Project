import { Routes, Route } from "react-router-dom";
import { Home } from "./component/Home";
import { About } from "./Page/About";
import { Social } from "./Page/Social";
import { Login } from "./Page/Login";
import { Signup } from "./Page/Signup";
import ProductDetails from "./Page/ProductDetails";
import Products from "./Page/Products";
import { NotFound } from "./Page/NotFound";
import { Admin } from "./Page/Admin";
import { ProtectedRoute } from "./component/ProtectedRoute";
import WhatsAppFloat from "./component/WhatsAppFloat";
import { firebaseConfigError } from "./firebase";
import "./App.css";

function FirebaseSetupNotice() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[#FAF7F2] px-6 text-center">
      <h1 className="font-lora text-2xl font-bold text-[#2B1D1A]">
        Firebase is not configured
      </h1>

      <p className="max-w-lg font-quicksand text-sm text-[#6E5C50]">
        {firebaseConfigError}. Copy <code>.env.example</code> to{" "}
        <code>.env.local</code>, fill in the values from the Firebase console
        (Project settings → General → Your apps), then restart the dev server.
      </p>
    </main>
  );
}

function App() {
  if (firebaseConfigError) {
    return <FirebaseSetupNotice />;
  }

  return (
    <>
      <WhatsAppFloat />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/About" element={<About />} />
        <Route path="/Social" element={<Social />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
