import { initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";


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

    // Analytics not initialised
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
