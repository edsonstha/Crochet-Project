import { useState, useEffect, useCallback } from "react";
import { getProducts } from "../services/productService";
import type { Product } from "../data/Products";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getProducts();
      setProducts(data);
      setError("");
    } catch (err) {
      console.error("[useProducts] load failed:", err);
      setError(err instanceof Error ? err.message : "Failed to load products.");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => void reload(), []);

  return { products, loading, error, reload };
}

