import {
  addDoc,
  collection,
  doc,
  getDocs,
  serverTimestamp,
  writeBatch,
} from "firebase/firestore";
import { auth } from "../firebase";

import { db, isFirebaseReady } from "../firebase";
import type { Product } from "../data/Products";

export const DEFAULT_CATEGORY_NAMES = [
  "Toys",
  "Bags",
  "Dolls",
  "Rattles",
  "Teethers",
  "Clothing",
  "Accessories",
  "Other",
];

export type Category = {
  id: string;
  name: string;
  normalizedName: string;
  createdAt?: unknown;
  updatedAt?: unknown;
};

function categoriesCollection() {
  if (!isFirebaseReady) {
    throw new Error(
      "Firebase is not configured. Add the VITE_FIREBASE_* variables to .env.local and restart the dev server.",
    );
  }

  return collection(db, "categories");
}

function normalizeName(name: string): string {
  return name.trim().replace(/\s+/g, " ").toLowerCase();
}

async function describeWriteError(error: unknown): Promise<string> {
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? String((error as { code?: unknown }).code)
      : "";

  if (code === "permission-denied") {
    const user = auth.currentUser;
    if (!user) {
      return "Category changes require an administrator account. Please sign in again.";
    }

    try {
      const token = await user.getIdTokenResult();
      if (token.claims.admin !== true) {
        return "Your account is signed in but does not have the admin custom claim. Ask the owner to grant admin access, then sign in again.";
      }
    } catch (tokenError) {
      console.error("[categoryService] could not verify admin claim:", tokenError);
      return "Could not verify your admin status. Please refresh your session and sign in again.";
    }

    return "Your admin claim is present, but Firebase rejected the category write. The deployed Firestore rules may be missing or may belong to a different Firebase project.";
  }

  if (code === "unavailable") {
    return "Firestore is unreachable. Check your internet connection and try again.";
  }

  return error instanceof Error ? error.message : "Unknown Firestore error.";
}

function describeReadError(error: unknown): string {
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? String((error as { code?: unknown }).code)
      : "";

  if (code === "permission-denied") {
    return "Categories could not be read. The deployed Firestore rules must allow public reads from the categories collection.";
  }

  if (code === "unavailable") {
    return "Firestore is unreachable. Check your internet connection and try again.";
  }

  return error instanceof Error ? error.message : "Unknown Firestore error.";
}

function toCategory(id: string, data: Record<string, unknown>): Category {
  const name = String(data.name ?? "").trim();
  return {
    id,
    name,
    normalizedName: String(data.normalizedName ?? normalizeName(name)),
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
  };
}

export async function getCategories(): Promise<Category[]> {
  try {
    const snapshot = await getDocs(categoriesCollection());
    return snapshot.docs
      .map((document) => toCategory(document.id, document.data()))
      .filter((category) => category.name);
  } catch (error) {
    console.error("[categoryService] getCategories failed:", error);
    throw new Error(describeReadError(error));
  }
}

export async function ensureCategories(names: string[]): Promise<Category[]> {
  const existing = await getCategories();
  const known = new Set(existing.map((category) => category.normalizedName));

  // The default categories are seeded once, when the collection is empty, so a
  // fresh store starts with a usable catalogue. After that we only create
  // categories that products actually reference. Re-adding the defaults on
  // every refresh is what made deleted categories keep coming back.
  const seedNames =
    existing.length === 0 ? [...DEFAULT_CATEGORY_NAMES, ...names] : names;

  const missing = Array.from(
    new Map(
      seedNames
        .map((name) => name.trim().replace(/\s+/g, " "))
        .filter(Boolean)
        .map((name) => [normalizeName(name), name]),
    ).values(),
  ).filter((name) => !known.has(normalizeName(name)));

  if (missing.length === 0) return existing;

  try {
    await Promise.all(
      missing.map((name) =>
        addDoc(categoriesCollection(), {
          name,
          normalizedName: normalizeName(name),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        }),
      ),
    );
    return getCategories();
  } catch (error) {
    console.error("[categoryService] ensureCategories failed:", error);
    throw new Error(await describeWriteError(error));
  }
}

export async function createCategory(name: string): Promise<Category> {
  const cleanName = name.trim().replace(/\s+/g, " ");
  if (!cleanName) throw new Error("Category name is required.");

  const existing = await getCategories();
  if (existing.some((category) => category.normalizedName === normalizeName(cleanName))) {
    throw new Error("A category with this name already exists.");
  }

  try {
    const reference = await addDoc(categoriesCollection(), {
      name: cleanName,
      normalizedName: normalizeName(cleanName),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { id: reference.id, name: cleanName, normalizedName: normalizeName(cleanName) };
  } catch (error) {
    console.error("[categoryService] createCategory failed:", error);
    throw new Error(await describeWriteError(error));
  }
}

export async function renameCategory(
  category: Category,
  nextName: string,
  products: Product[],
): Promise<void> {
  const cleanName = nextName.trim().replace(/\s+/g, " ");
  if (!cleanName) throw new Error("Category name is required.");

  const existing = await getCategories();
  if (
    existing.some(
      (item) =>
        item.id !== category.id &&
        item.normalizedName === normalizeName(cleanName),
    )
  ) {
    throw new Error("A category with this name already exists.");
  }

  const affectedProducts = products.filter(
    (product) => product.category === category.name,
  );

  try {
    const batch = writeBatch(db);
    batch.update(doc(db, "categories", category.id), {
      name: cleanName,
      normalizedName: normalizeName(cleanName),
      updatedAt: serverTimestamp(),
    });
    affectedProducts.forEach((product) => {
      batch.update(doc(db, "products", product.id), {
        category: cleanName,
        updatedAt: serverTimestamp(),
      });
    });
    await batch.commit();
  } catch (error) {
    console.error("[categoryService] renameCategory failed:", error);
    throw new Error(await describeWriteError(error));
  }
}

export async function deleteCategory(
  category: Category,
  products: Product[],
  replacementName?: string,
): Promise<void> {
  const affectedProducts = products.filter(
    (product) => product.category === category.name,
  );

  if (affectedProducts.length > 0 && !replacementName) {
    throw new Error("Choose another category before deleting this category.");
  }

  if (replacementName) {
    const existing = await getCategories();
    const replacement = normalizeName(replacementName);
    if (
      replacement === category.normalizedName ||
      !existing.some((item) => item.normalizedName === replacement)
    ) {
      throw new Error("Choose another existing category for reassignment.");
    }
  }

  try {
    const batch = writeBatch(db);
    affectedProducts.forEach((product) => {
      batch.update(doc(db, "products", product.id), {
        category: replacementName,
        updatedAt: serverTimestamp(),
      });
    });
    batch.delete(doc(db, "categories", category.id));
    await batch.commit();
  } catch (error) {
    console.error("[categoryService] deleteCategory failed:", error);
    throw new Error(await describeWriteError(error));
  }
}
