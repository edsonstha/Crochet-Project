import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Navbar } from "./../component/Navbar";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export function Login() {
  const [toggle, setToggle] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/admin");
    } catch {
      setError("Login failed. Please check your email and password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />
      <section className="flex mt-30 items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl bg-[#dbd3c7] p-8 shadow-lg">
          {/* Header */}
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-[#2B1D1A]">Login To</h2>
            <h3 className="text-2xl text-[#2B1D1A]/70">Your Account</h3>
          </div>

          {/* Form */}
          <form className="flex flex-col gap-6" onSubmit={handleLogin}>
            {/* Email */}
            <label className="flex flex-col gap-1">
              <p className="text-sm font-semibold text-[#2B1D1A]">Email</p>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="border-b-2 border-[#a89c88] bg-transparent px-1 py-2 text-base text-[#2B1D1A] placeholder-[#8A7A70] outline-none transition-colors focus:border-[#A64B42]"
                placeholder="Enter your email"
              />
            </label>

            {/* Password */}
            <label className="flex flex-col gap-1">
              <p className="text-sm font-semibold text-[#2B1D1A]">Password</p>

              <div className="relative">
                <input
                  type={toggle ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full border-b-2 border-[#a89c88] bg-transparent px-1 py-2 pr-12 text-base text-[#2B1D1A] placeholder-[#8A7A70] outline-none transition-colors focus:border-[#A64B42]"
                  placeholder="Enter your password"
                />

                <button
                  type="button"
                  onClick={() => setToggle((prev) => !prev)}
                  className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center justify-center w-8 h-8 rounded-full text-[#6E5C50] hover:text-[#A64B42] hover:bg-[#A64B42]/10 transition-colors cursor-pointer"
                  aria-label={toggle ? "Hide password" : "Show password"}
                >
                  {toggle ? (
                    <img
                      src="https://img.icons8.com/?size=100&id=60022&format=png&color=000000"
                      alt="hide"
                      width={20}
                    />
                  ) : (
                    <img
                      src="https://img.icons8.com/?size=100&id=100236&format=png&color=000000"
                      alt="show"
                      width={20}
                    />
                  )}
                </button>
              </div>
            </label>
            {error && (
              <p className="text-sm text-red-600" role="alert">
                {error}
              </p>
            )}
            {/* Submit */}
            <button
              type="submit"
              className="mt-2 w-full rounded-xl bg-[#A64B42] px-6 py-3 text-base font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8B3D35] hover:shadow-lg cursor-pointer"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login →"}
            </button>

            {/* Signup link */}
            <p className="text-center text-sm text-[#6E5C50]">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="font-semibold text-[#A64B42] hover:underline"
              >
                Sign Up
              </Link>
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
