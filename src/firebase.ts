import { initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";

/**
 * Firebase is configured through `VITE_`-prefixed environment variables so the
 * same code can point at any project. See `.env.example` for the full list.
 *
 * The values below are the public web config of the existing
 * `crochet-project-6fee6` project. Firebase web config values are not secrets
 * (they are shipped to every browser), so they are kept only as a fallback so
 * the deployed site keeps working before the environment variables are set.
 * They are never a substitute for Firestore security rules.
 */
const FALLBACK_CONFIG = {
  apiKey: "AIzaSyCCGULjHjVfAJ8T2NZo8aHLRz2_iYDhDdw",
  authDomain: "crochet-project-6fee6.firebaseapp.com",
  projectId: "crochet-project-6fee6",
  storageBucket: "crochet-project-6fee6.firebasestorage.app",
  messagingSenderId: "990147702241",
  appId: "1:990147702241:web:6e777d4b466c95bd8836a0",
};

type ConfigKey = keyof typeof FALLBACK_CONFIG;

const ENV_KEYS: Record<ConfigKey, string> = {
  apiKey: "VITE_FIREBASE_API_KEY",
  authDomain: "VITE_FIREBASE_AUTH_DOMAIN",
  projectId: "VITE_FIREBASE_PROJECT_ID",
  storageBucket: "VITE_FIREBASE_STORAGE_BUCKET",
  messagingSenderId: "VITE_FIREBASE_MESSAGING_SENDER_ID",
  appId: "VITE_FIREBASE_APP_ID",
};

function readConfigValue(key: ConfigKey): string {
  // `import.meta.env` only exists in Vite; guard it so any non-Vite consumer
  // (scripts, tests) falls back to the config below instead of crashing.
  const env =
    typeof import.meta !== "undefined" && import.meta.env
      ? (import.meta.env as Record<string, string | undefined>)
      : {};

  const fromEnv = env[ENV_KEYS[key]];

  if (typeof fromEnv === "string" && fromEnv.trim() !== "") {
    return fromEnv.trim();
  }

  return FALLBACK_CONFIG[key];
}

export const firebaseConfig = {
  apiKey: readConfigValue("apiKey"),
  authDomain: readConfigValue("authDomain"),
  projectId: readConfigValue("projectId"),
  storageBucket: readConfigValue("storageBucket"),
  messagingSenderId: readConfigValue("messagingSenderId"),
  appId: readConfigValue("appId"),
};

/** Non-null when a required config value is missing, used to show a setup notice. */
export const firebaseConfigError: string | null = (() => {
  const missing = (Object.keys(ENV_KEYS) as ConfigKey[]).filter(
    (key) => !firebaseConfig[key],
  );

  return missing.length
    ? `Missing Firebase configuration: ${missing
      .map((key) => ENV_KEYS[key])
      .join(", ")}`
    : null;
})();

function initializeFirebase(): {
  app: FirebaseApp | null;
  auth: Auth | null;
  db: Firestore | null;
} {
  if (firebaseConfigError) {
    console.error(`[firebase] ${firebaseConfigError}`);
    return { app: null, auth: null, db: null };
  }

  try {
    const app = initializeApp(firebaseConfig);

    // Analytics is intentionally not initialised: it is unavailable in many
    // environments (blocked, unsupported, or simply not configured) and must
    // never prevent the shop from loading. Add it here only if you need it.

    return {
      app,
      auth: getAuth(app),
      db: getFirestore(app),
    };
  } catch (error) {
    console.error("[firebase] Failed to initialise Firebase:", error);
    return { app: null, auth: null, db: null };
  }
}

const firebase = initializeFirebase();
if (!firebase.auth || !firebase.db) {
  throw new Error(
    "Firebase initialization failed. Check your Firebase configuration and console errors.",
  );
}

export const auth: Auth = firebase.auth;
export const db: Firestore = firebase.db;
export const isFirebaseReady = firebase.app !== null;
