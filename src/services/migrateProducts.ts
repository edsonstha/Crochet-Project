import { collection, doc, getDocs, setDoc, serverTimestamp } from "firebase/firestore";

import { db, isFirebaseReady } from "../firebase";
import { products } from "../data/Products";

export async function migrateProducts(): Promise<{
  created: number;
  skipped: number;
  total: number;
}> {
  if (!isFirebaseReady) {
    throw new Error(
      "Firebase is not configured. Add the VITE_FIREBASE_* variables to .env.local and restart the dev server.",
    );
  }

  const snapshot = await getDocs(collection(db, "products"));

  const existingIds = new Set(snapshot.docs.map((document) => document.id));
  const existingNames = new Set(
    snapshot.docs.map((document) =>
      String(document.data().name ?? "")
        .trim()
        .toLowerCase(),
    ),
  );

  let created = 0;
  let skipped = 0;

  for (const { id, ...product } of products) {
    const nameKey = product.name.trim().toLowerCase();

    if (existingIds.has(id) || existingNames.has(nameKey)) {
      skipped += 1;
      continue;
    }

    await setDoc(doc(db, "products", id), {
      name: product.name,
      price: product.price,
      category: product.category,
      description: product.description,
      available: product.available,
      keyword: product.keyword ?? [],
      src: product.src ?? null,
      sec: product.sec ?? null,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    existingIds.add(id);
    existingNames.add(nameKey);
    created += 1;
  }

  return { created, skipped, total: products.length };
}
