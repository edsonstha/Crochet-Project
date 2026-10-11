import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Navbar } from "./../component/Navbar";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useAuth } from "../contexts/AuthContext";

function describeAuthError(error: unknown): string {
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? String((error as { code?: unknown }).code)
      : "";

  switch (code) {
    case "auth/invalid-email":
      return "That email address is not valid.";
    case "auth/user-disabled":
      return "This account has been disabled. Contact the shop owner.";
    case "auth/user-not-found":
    case "auth/wrong-password":
    case "auth/invalid-credential":
      return "Incorrect email or password. Please try again.";
    case "auth/too-many-requests":
      return "Too many failed attempts. Wait a few minutes and try again.";
    case "auth/network-request-failed":
      return "Network error. Check your connection and try again.";
    default:
      return "Login failed. Please check your email and password.";
  }
}

export function Login() {
  const [toggle, setToggle] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const { refreshClaims } = useAuth();

  const redirectTo =
    (location.state as { from?: string } | null)?.from ?? "/admin";

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const credential = await signInWithEmailAndPassword(auth, email, password);

      // Force an ID token refresh so a custom claim granted by the admin script
      // is visible immediately, then verify it before entering the dashboard.
      const tokenResult = await credential.user.getIdTokenResult(true);

      if (tokenResult.claims.admin !== true) {
        await signOut(auth);
        setError(
          "This account does not have admin access. Ask the shop owner to grant the admin claim.",
        );
        return;
      }

      await refreshClaims();
      navigate(redirectTo, { replace: true });
    } catch (err) {
      console.error("[login] sign in failed:", err);
      setError(describeAuthError(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />
      <section className="flex min-h-[calc(100vh-140px)] items-center justify-center px-4 py-8 sm:py-16">
        <div className="w-full max-w-md rounded-2xl bg-card border border-[#D4C7A9] p-6 sm:p-8 shadow-md">
          {/* Header */}
          <div className="mb-6 sm:mb-8 text-center">
            <h1 className="text-2xl sm:text-3xl font-bold font-lora text-[#2B1D1A]">Login To</h1>
            <h2 className="text-xl sm:text-2xl font-quicksand text-[#2B1D1A]/70 mt-1">Your Account</h2>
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
                autoComplete="email"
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
                  autoComplete="current-password"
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
              className="mt-2 w-full rounded-xl bg-[#A64B42] px-6 py-3 text-base font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8B3D35] hover:shadow-lg cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login →"}
            </button>

            {/* Signup link */}
            <p className="text-center text-sm text-[#6E5C50]">
              Need admin access?{" "}
              <Link
                to="/signup"
                className="font-semibold text-[#A64B42] hover:underline"
              >
                Request an account
              </Link>
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
