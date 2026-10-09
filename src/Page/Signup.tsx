import { useState } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "./../component/Navbar";

export function Signup() {
  const [toggle, setToggle] = useState(false);
  const [toggleConfirm, setToggleConfirm] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const match = password === confirm && confirm.length > 0;

  return (
    <>
      <Navbar />
      <section className="flex mt-10 items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl bg-[#dbd3c7] p-8 shadow-lg">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-[#2B1D1A]">Create</h2>
            <h3 className="text-2xl text-[#2B1D1A]/70">Your Account</h3>
          </div>

          <form
            className="flex flex-col gap-6"
            onSubmit={(e) => {
              e.preventDefault();
              if (!match) return;
              console.log({ name, email, password });
            }}
          >
            <label className="flex flex-col gap-1">
              <p className="text-sm font-semibold text-[#2B1D1A]">Name</p>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border-b-2 border-[#a89c88] bg-transparent px-1 py-2 text-base text-[#2B1D1A] placeholder-[#8A7A70] outline-none transition-colors focus:border-[#A64B42]"
                placeholder="Enter your name"
              />
            </label>

            <label className="flex flex-col gap-1">
              <p className="text-sm font-semibold text-[#2B1D1A]">Email</p>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border-b-2 border-[#a89c88] bg-transparent px-1 py-2 text-base text-[#2B1D1A] placeholder-[#8A7A70] outline-none transition-colors focus:border-[#A64B42]"
                placeholder="Enter your email"
              />
            </label>

            <label className="flex flex-col gap-1">
              <p className="text-sm font-semibold text-[#2B1D1A]">Password</p>

              <div className="relative">
                <input
                  type={toggle ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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

            <label className="flex flex-col gap-1">
              <p className="text-sm font-semibold text-[#2B1D1A]">
                Confirm Password
              </p>

              <div className="relative">
                <input
                  type={toggleConfirm ? "text" : "password"}
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  className="w-full border-b-2 border-[#a89c88] bg-transparent px-1 py-2 pr-12 text-base text-[#2B1D1A] placeholder-[#8A7A70] outline-none transition-colors focus:border-[#A64B42]"
                  placeholder="Re-enter your password"
                />

                <button
                  type="button"
                  onClick={() => setToggleConfirm((prev) => !prev)}
                  className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center justify-center w-8 h-8 rounded-full text-[#6E5C50] hover:text-[#A64B42] hover:bg-[#A64B42]/10 transition-colors cursor-pointer"
                  aria-label={toggleConfirm ? "Hide password" : "Show password"}
                >
                  {toggleConfirm ? (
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

              {confirm.length > 0 && !match && (
                <p className="text-xs text-red-600 mt-1">
                  Passwords do not match
                </p>
              )}
            </label>

            <button
              type="submit"
              disabled={!match}
              className="mt-2 w-full rounded-xl bg-[#A64B42] px-6 py-3 text-base font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8B3D35] hover:shadow-lg cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:bg-[#A64B42] disabled:hover:shadow-md"
            >
              Sign Up →
            </button>

            <p className="text-center text-sm text-[#6E5C50]">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-[#A64B42] hover:underline"
              >
                Login
              </Link>
            </p>
          </form>
        </div>
      </section>
    </>
  );
}