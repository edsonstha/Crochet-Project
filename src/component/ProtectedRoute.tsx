import { useEffect, useState, type ReactNode } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";

import { useAuth } from "../contexts/AuthContext";
import { auth } from "../firebase";

type ProtectedRouteProps = {
  children: ReactNode;
};

function CheckingAccess() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAF7F2] px-4">
      <p className="font-quicksand text-sm font-semibold text-[#6E5C50]">
        Checking your access...
      </p>
    </main>
  );
}

function AccessDenied() {
  const [signingOut, setSigningOut] = useState(false);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#FAF7F2] px-4 text-center">
      <p className="font-lora text-2xl font-bold text-[#2B1D1A] sm:text-3xl">
        Admin access required
      </p>

      <p className="max-w-md font-quicksand text-sm text-[#6E5C50]">
        This account is signed in but is not an administrator. Admin rights are
        granted through a Firebase custom claim, not by editing anything in the
        browser.
      </p>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="rounded-xl bg-[#A64B42] px-6 py-3 font-quicksand text-sm font-bold text-white transition-colors hover:bg-[#8B3D35]"
        >
          Back to Shop
        </Link>

        <button
          type="button"
          disabled={signingOut}
          onClick={async () => {
            setSigningOut(true);
            await auth.signOut();
          }}
          className="rounded-xl border border-[#D4C7A9] bg-white px-6 py-3 font-quicksand text-sm font-bold text-[#2B1D1A] transition-colors hover:bg-[#A64B42]/10 disabled:opacity-60"
        >
          {signingOut ? "Signing out..." : "Sign out"}
        </button>
      </div>
    </main>
  );
}

/**
 * Guard for the admin dashboard. A visitor must be signed in **and** carry the
 * `admin` custom claim on their Firebase ID token, which is what the Firestore
 * and Storage security rules check as well.
 */
export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, isAdmin, initializing, resolvingClaims } = useAuth();
  const location = useLocation();

  useEffect(() => {
    document.title = "Admin | Shrestha Crochet";
  }, []);

  if (initializing || (user && resolvingClaims)) {
    return <CheckingAccess />;
  }

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: `${location.pathname}${location.search}` }}
      />
    );
  }

  if (!isAdmin) {
    return <AccessDenied />;
  }

  return <>{children}</>;
}
