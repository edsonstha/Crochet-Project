
import { addProduct, getProducts } from "./productService";
import { products } from "../data/Products";

export async function migrateProducts() {
  const existingProducts = await getProducts();

  if (existingProducts.length > 0) {
    throw new Error(
      "Firestore already contains products. Migration stopped to avoid duplicates.",
    );
  }

  for (const { id, ...product } of products) {
    await addProduct(product);
  }

  return products.length;
}