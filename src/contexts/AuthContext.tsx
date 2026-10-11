import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { onAuthStateChanged, signOut, type User } from "firebase/auth";

import { auth, isFirebaseReady } from "../firebase";

export type AdminClaims = {
  admin?: boolean;
  [key: string]: unknown;
};

type AuthContextValue = {
  user: User | null;
  /** True once Firebase has reported the initial auth state. */
  initializing: boolean;
  /** True while the ID token (and therefore the admin claim) is being read. */
  resolvingClaims: boolean;
  /** True only for users whose ID token carries the `admin` custom claim. */
  isAdmin: boolean;
  claims: AdminClaims;
  error: string;
  /** Re-reads the ID token claims from the server; resolves to the admin flag. */
  refreshClaims: () => Promise<boolean>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function isAdminClaim(claims: AdminClaims | null): boolean {
  return claims?.admin === true;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [claims, setClaims] = useState<AdminClaims>({});
  const [initializing, setInitializing] = useState(true);
  const [resolvingClaims, setResolvingClaims] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isFirebaseReady) {
      setInitializing(false);
      setError(
        "Firebase is not configured. Add the VITE_FIREBASE_* variables to .env.local and restart the dev server.",
      );
      return;
    }

    let active = true;

    const unsubscribe = onAuthStateChanged(
      auth,
      async (currentUser) => {
        if (!active) return;

        setUser(currentUser);

        if (!currentUser) {
          setClaims({});
          setInitializing(false);
          return;
        }

        setResolvingClaims(true);

        try {
          // `getIdTokenResult()` returns the cached token and refreshes it only
          // when expired. The login screen forces a refresh when needed so a
          // freshly granted admin claim is picked up immediately.
          const tokenResult = await currentUser.getIdTokenResult();

          if (!active) return;

          setClaims(tokenResult.claims as AdminClaims);
          setError("");
        } catch (tokenError) {
          console.error("[auth] could not read ID token claims:", tokenError);

          if (!active) return;

          setClaims({});
          setError("Could not verify your account. Please sign in again.");
        } finally {
          if (active) {
            setResolvingClaims(false);
            setInitializing(false);
          }
        }
      },
      (authError) => {
        console.error("[auth] listener error:", authError);

        if (!active) return;

        setError("Authentication is temporarily unavailable. Please reload the page.");
        setInitializing(false);
      },
    );

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const refreshClaims = useCallback(async () => {
    const currentUser = auth.currentUser;

    if (!currentUser) {
      setClaims({});
      return false;
    }

    setResolvingClaims(true);

    try {
      const tokenResult = await currentUser.getIdTokenResult(true);
      const nextClaims = tokenResult.claims as AdminClaims;
      setClaims(nextClaims);
      setError("");
      return isAdminClaim(nextClaims);
    } catch (tokenError) {
      console.error("[auth] forced claim refresh failed:", tokenError);
      setClaims({});
      setError("Could not refresh your admin status. Please sign in again.");
      return false;
    } finally {
      setResolvingClaims(false);
    }
  }, []);

  const logout = useCallback(async () => {
    await signOut(auth);
    setUser(null);
    setClaims({});
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      initializing,
      resolvingClaims,
      isAdmin: isAdminClaim(claims),
      claims,
      error,
      refreshClaims,
      logout,
    }),
    [user, initializing, resolvingClaims, claims, error, refreshClaims, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside <AuthProvider>.");
  }

  return context;
}
