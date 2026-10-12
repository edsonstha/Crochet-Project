import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit as queryLimit,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";

import {
  auth,
  db,
  firebaseConfig,
  isFirebaseReady,
} from "../firebase";
import type { Product, ProductInput } from "../data/Products";

function productsCollection() {
  if (!isFirebaseReady) firebaseUnavailable();
  return collection(db, "products");
}

function firebaseUnavailable(): never {
  throw new Error(
    "Firebase is not configured. Add the VITE_FIREBASE_* variables to .env.local and restart the dev server.",
  );
}

function asString(value: unknown): string {
  return typeof value === "string" ? value : value == null ? "" : String(value);
}

function asOptionalString(value: unknown): string | undefined {
  const text = asString(value).trim();
  return text === "" ? undefined : text;
}

function asKeywordList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map(asString).map((item) => item.trim()).filter(Boolean);
  }

  if (typeof value === "string") {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
}

export function normalizeProduct(id: string, data: Record<string, unknown>): Product {
  const name = asString(data.name).trim();

  return {
    id,
    name,
    price: asString(data.price).trim(),
    category: asString(data.category).trim() || "Uncategorized",
    src: asOptionalString(data.src),
    sec: asOptionalString(data.sec),
    description: asString(data.description).trim(),
    available: data.available === true,
    keyword: asKeywordList(data.keyword),
    imagePath: asOptionalString(data.imagePath),
    secImagePath: asOptionalString(data.secImagePath),
    createdAt: (data.createdAt as Product["createdAt"]) ?? null,
    updatedAt: (data.updatedAt as Product["updatedAt"]) ?? null,
  };
}

function describeFirestoreError(error: unknown): string {
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? String((error as { code?: unknown }).code)
      : "";

  switch (code) {
      case "permission-denied":
        return "You do not have permission to view or modify products. Please sign in with an administrator account.";
      case "unavailable":
        return "Firestore is unreachable. Check your internet connection and try again.";
      case "unauthenticated":
        return "Your session expired. Please sign in again.";
  }

  return error instanceof Error ? error.message : "Unknown Firestore error.";
}

/** Reads every product document. Rejects (never silently falls back to seed data). */
export async function getProducts(): Promise<Product[]> {
  if (!isFirebaseReady) firebaseUnavailable();

  try {
    const snapshot = await getDocs(productsCollection());

    return snapshot.docs.map((document) =>
      normalizeProduct(document.id, document.data() as Record<string, unknown>),
    );
  } catch (error) {
    
    console.error("[productService] getProducts failed:", error);
    throw new Error(describeFirestoreError(error));
  }
}

/** Reads a single product document by id. Returns null when it does not exist. */
export async function getProductById(id: string): Promise<Product | null> {
  if (!isFirebaseReady) firebaseUnavailable();

  try {
    const snapshot = await getDoc(doc(db, "products", id));

    if (snapshot.exists()) {
      return normalizeProduct(snapshot.id, snapshot.data() as Record<string, unknown>);
    }

    const legacySnapshot = await getDocs(
      query(productsCollection(), where("id", "==", id), queryLimit(1)),
    );
    const legacyDocument = legacySnapshot.docs[0];

    return legacyDocument
      ? normalizeProduct(
          legacyDocument.id,
          legacyDocument.data() as Record<string, unknown>,
        )
      : null;
  } catch (error) {
    console.error(`[productService] getProductById(${id}) failed:`, error);
    throw new Error(describeFirestoreError(error));
  }
}

/** Reads a few other products from the same category for the "You may also like" section. */
export async function getRelatedProducts(
  category: string,
  excludeId: string,
  max = 4,
): Promise<Product[]> {
  if (!isFirebaseReady) firebaseUnavailable();

  try {
    const relatedQuery = query(
      productsCollection(),
      where("category", "==", category),
      queryLimit(max + 1),
    );

    const snapshot = await getDocs(relatedQuery);

    return snapshot.docs
      .filter((document) => document.id !== excludeId)
      .slice(0, max)
      .map((document) =>
        normalizeProduct(document.id, document.data() as Record<string, unknown>),
      );
  } catch (error) {
    console.error("[productService] getRelatedProducts failed:", error);
    throw new Error(describeFirestoreError(error));
  }
}

function toFirestoreData(product: ProductInput): Record<string, unknown> {
  const data: Record<string, unknown> = {
    name: product.name.trim(),
    price: product.price.trim(),
    category: product.category.trim(),
    description: product.description.trim(),
    available: product.available === true,
    keyword: product.keyword ?? [],
    src: product.src?.trim() || null,
    sec: product.sec?.trim() || null,
    imagePath: product.imagePath?.trim() || null,
    secImagePath: product.secImagePath?.trim() || null,
  };

  return data;
}

/** Creates a product and returns the new document id. */
export async function addProduct(product: ProductInput): Promise<string> {
  if (!isFirebaseReady) firebaseUnavailable();

  try {
    const reference = await addDoc(productsCollection(), {
      ...toFirestoreData(product),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return reference.id;
  } catch (error) {
    console.error("[productService] addProduct failed:", error);
    throw new Error(describeFirestoreError(error));
  }
}

/** Updates an existing product document. */
export async function updateProduct(
  id: string,
  product: ProductInput,
): Promise<void> {
  if (!isFirebaseReady) firebaseUnavailable();

  try {
    await updateDoc(doc(db, "products", id), {
      ...toFirestoreData(product),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error(`[productService] updateProduct(${id}) failed:`, error);
    throw new Error(describeFirestoreError(error));
  }
}

/** Updates only the stock flag of a product. */
export async function updateProductStock(
  id: string,
  available: boolean,
): Promise<void> {
  if (!isFirebaseReady) firebaseUnavailable();

  try {
    await updateDoc(doc(db, "products", id), {
      available,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("[Firebase diagnostic]", {
      projectId: firebaseConfig.projectId,
      uid: auth.currentUser?.uid ?? null,
      isAuthenticated: auth.currentUser !== null,
    });

    console.error(
      `[productService] updateProductStock(${id}) failed:`,
      error,
    );

    throw new Error(describeFirestoreError(error));
  }
}


/** Deletes a product document. */
export async function deleteProduct(id: string): Promise<void> {
  if (!isFirebaseReady) firebaseUnavailable();

  try {
    await deleteDoc(doc(db, "products", id));
  } catch (error) {
    console.error(`[productService] deleteProduct(${id}) failed:`, error);
    throw new Error(describeFirestoreError(error));
  }
}
