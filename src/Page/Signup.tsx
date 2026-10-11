import { Link } from "react-router-dom";
import { Navbar } from "./../component/Navbar";

/**
 * Public sign-ups are intentionally disabled.
 *
 * This shop has exactly one administrator. Newly registered Firebase users are
 * ordinary users with no admin claim, so they could never manage products, and
 * an open sign-up form would only create unused accounts. Administrator
 * accounts are created manually in the Firebase console and promoted with the
 * `admin` custom claim (see README -> Firebase Setup).
 *
 * To re-enable public sign-up, create the account with
 * `createUserWithEmailAndPassword(auth, email, password)` here and send the new
 * user to /login. Never grant the admin claim from the client.
 */
export function Signup() {
  return (
    <>
      <Navbar />
      <section className="flex min-h-[calc(100vh-140px)] items-center justify-center px-4 py-8 sm:py-16">
        <div className="w-full max-w-md rounded-2xl bg-card border border-[#D4C7A9] p-6 sm:p-8 shadow-md">
          <div className="mb-6 sm:mb-8 text-center">
            <h1 className="text-2xl sm:text-3xl font-bold font-lora text-[#2B1D1A]">Create</h1>
            <h2 className="text-xl sm:text-2xl font-quicksand text-[#2B1D1A]/70 mt-1">Your Account</h2>
          </div>

          <p className="font-quicksand text-sm leading-relaxed text-[#2B1D1A]/80">
            Public sign-up is currently disabled. This shop is run by a single
            administrator, so accounts are created directly in the Firebase
            console.
          </p>

          <p className="font-quicksand mt-4 text-sm leading-relaxed text-[#6E5C50]">
            If you need access to the dashboard, ask the shop owner to add your
            email as an administrator. Ordinary accounts cannot add, edit, or
            delete products.
          </p>

          <Link
            to="/login"
            className="mt-8 block rounded-xl bg-[#A64B42] px-6 py-3 text-center text-sm sm:text-base font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8B3D35] hover:shadow-lg"
          >
            Back to Login →
          </Link>
        </div>
      </section>
    </>
  );
}
