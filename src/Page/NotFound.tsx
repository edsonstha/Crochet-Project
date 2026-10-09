import { Link } from "react-router-dom";
import { Navbar } from "./../component/Navbar";

export function NotFound() {
  return (
    <>
      <Navbar />
      <section className="flex min-h-[80vh] flex-col items-center justify-center px-4 text-center">
        <h1 className="text-8xl font-bold text-[#A64B42]">404</h1>
        <h2 className="mt-4 text-3xl font-bold text-[#2B1D1A]">
          Oops! Page not found
        </h2>
        <p className="mt-3 max-w-md text-base text-[#6E5C50]">
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back to the cozy stuff.
        </p>

        <Link
          to="/"
          className="mt-8 rounded-xl bg-[#A64B42] px-8 py-3 text-base font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8B3D35] hover:shadow-lg"
        >
          Back to Home →
        </Link>
      </section>
    </>
  );
}