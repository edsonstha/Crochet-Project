
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

import { db } from "../firebase";
import type { Product } from "../data/Products";

const productsCollection = collection(db, "products");

export async function getProducts(): Promise<Product[]> {
  const snapshot = await getDocs(productsCollection);

  return snapshot.docs.map((document) => ({
    ...document.data(),
    id: document.id,
  })) as Product[];
}

export async function addProduct(product: Omit<Product, "id">) {
  const { id, ...productData } = product as Product;

  return addDoc(productsCollection, productData);
}

export async function updateProduct(
  id: string,
  product: Omit<Product, "id">,
) {
  const productRef = doc(db, "products", id);
  return updateDoc(productRef, { ...product });
}

export async function deleteProduct(id: string) {
  const productRef = doc(db, "products", id);
  return deleteDoc(productRef);
}