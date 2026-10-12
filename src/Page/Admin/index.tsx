import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Navbar } from "../../component/Navbar";
import type { ImageSlotValue } from "../../component/ImageUploadField";
import { useAuth } from "../../contexts/AuthContext";
import type { Product } from "../../data/Products";
import { addProduct, deleteProduct, getProducts, updateProduct, updateProductStock } from "../../services/productService";
import { migrateProducts } from "../../services/migrateProducts";
import { AdminUI } from "./AdminUI";
import { CATEGORIES, EMPTY_FORM, EMPTY_IMAGE, keywordsFromText, randomDraftId } from "./adminConstants";
import type { Notice, ProductFormValues } from "./adminTypes";
import {
  createCategory,
  deleteCategory,
  ensureCategories,
  getCategories,
  renameCategory,
  type Category,
} from "../../services/categoryService";
import "./Admin.css";

export function Admin() {
  const navigate = useNavigate();
  const { user, logout, refreshClaims } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState<Notice>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [importing, setImporting] = useState(false);
  const [busyProductId, setBusyProductId] = useState<string | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryLoading, setCategoryLoading] = useState(true);
  const [categorySaving, setCategorySaving] = useState(false);
  const [categoryError, setCategoryError] = useState("");
  const [form, setForm] = useState<ProductFormValues>(EMPTY_FORM);
  const [image, setImage] = useState<ImageSlotValue>(EMPTY_IMAGE);
  const [imageSec, setImageSec] = useState<ImageSlotValue>(EMPTY_IMAGE);
  const [draftId] = useState(randomDraftId);

  const categoryNames = useMemo(
    () => categories.map((category) => category.name),
    [categories],
  );

  const loadProducts = useCallback(async () => {
    try {
      setError("");
      setProducts(await getProducts());
    } catch (err) {
      console.error("[admin] failed to load products:", err);
      setError(err instanceof Error ? `Could not load products: ${err.message}` : "Could not load products. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void loadProducts(); }, [loadProducts]);
  useEffect(() => {
    if (loading) return;

    let cancelled = false;
    setCategoryLoading(true);
    setCategoryError("");

    void getCategories()
      .then((storedCategories) =>
        ensureCategories(
          storedCategories.length > 0
            ? products.map((product) => product.category)
            : [...CATEGORIES, ...products.map((product) => product.category)],
        ),
      )
      .then((nextCategories) => {
        if (!cancelled) setCategories(nextCategories);
      })
      .catch((err) => {
        if (!cancelled) {
          console.error("[admin] failed to load categories:", err);
          setCategoryError(
            err instanceof Error
              ? err.message
              : "Could not load categories. Please try again.",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setCategoryLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [loading, products]);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 6000);
    return () => clearTimeout(timer);
  }, [notice]);

  const counts = useMemo(() => ({
    total: products.length,
    inStock: products.filter((product) => product.available).length,
    outOfStock: products.filter((product) => !product.available).length,
  }), [products]);

  function resetForm() {
    setForm(EMPTY_FORM);
    setImage(EMPTY_IMAGE);
    setImageSec(EMPTY_IMAGE);
    setEditingId(null);
    setShowForm(false);
  }

  function startEdit(product: Product) {
    setForm({
      name: product.name,
      price: product.price,
      category: categoryNames.includes(product.category)
        ? product.category
        : product.category || categoryNames[0] || CATEGORIES[0],
      description: product.description,
      available: product.available,
      keywordText: (product.keyword ?? []).join(", "),
    });
    setImage({ url: product.src ?? "", path: product.imagePath ?? null, pending: false });
    setImageSec({ url: product.sec ?? "", path: product.secImagePath ?? null, pending: false });
    setEditingId(product.id);
    setShowForm(true);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = form.name.trim();
    const price = form.price.trim();
    const category = form.category.trim();
    const description = form.description.trim();
    if (!name || !price || !category || !description) {
      setError("Name, price, category and description are all required.");
      return;
    }
    if (Number(price) <= 0 || !Number.isFinite(Number(price))) {
      setError("Price must be a number greater than zero.");
      return;
    }
    setSaving(true);
    setError("");
    const productData = {
      name, price, category, description, available: form.available,
      keyword: keywordsFromText(form.keywordText),
      src: image.url || undefined, sec: imageSec.url || undefined,
      imagePath: image.path ?? undefined, secImagePath: imageSec.path ?? undefined,
    };
    try {
      if (editingId) await updateProduct(editingId, productData);
      else await addProduct(productData);
      setNotice({ type: "success", text: editingId ? `"${name}" updated successfully.` : `"${name}" added successfully.` });
      resetForm();
      await loadProducts();
    } catch (err) {
      console.error("[admin] save failed:", err);
      setError(err instanceof Error ? `Could not save the product: ${err.message}` : "Could not save the product. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(product: Product) {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) return;
    setBusyProductId(product.id);
    setError("");
    try {
      await deleteProduct(product.id);
      setNotice({ type: "success", text: `"${product.name}" deleted.` });
      await loadProducts();
    } catch (err) {
      console.error("[admin] delete failed:", err);
      setError(err instanceof Error ? `Could not delete "${product.name}": ${err.message}` : "Could not delete the product. Please try again.");
    } finally {
      setBusyProductId(null);
    }
  }

  async function handleToggleStock(product: Product) {
    setBusyProductId(product.id);
    setError("");
    try {
      await updateProductStock(product.id, !product.available);
      setProducts((current) => current.map((item) => item.id === product.id ? { ...item, available: !item.available } : item));
      setNotice({ type: "success", text: `"${product.name}" is now ${!product.available ? "in stock" : "out of stock"}.` });
    } catch (err) {
      console.error("[admin] stock update failed:", err);
      setError(err instanceof Error ? `Could not update stock: ${err.message}` : "Could not update stock. Please try again.");
      await loadProducts();
    } finally {
      setBusyProductId(null);
    }
  }

  async function handleImport() {
    if (!window.confirm("Import the products from src/data/Products.ts into Firestore? Existing products are never duplicated or overwritten.")) return;
    setImporting(true);
    setError("");
    try {
      const result = await migrateProducts();
      setNotice({ type: "success", text: `Import finished: ${result.created} created, ${result.skipped} already existed (${result.total} in the seed file).` });
      await loadProducts();
    } catch (err) {
      console.error("[admin] import failed:", err);
      setError(err instanceof Error ? `Import failed: ${err.message}` : "Import failed. Please try again.");
    } finally {
      setImporting(false);
    }

  }

  async function handleCreateCategory(name: string): Promise<string> {
    setCategorySaving(true);
    setCategoryError("");
    try {
      const createdCategory = await createCategory(name);
      setCategories(await getCategories());
      setNotice({ type: "success", text: `"${name.trim()}" category created.` });
      return createdCategory.name;
    } catch (err) {
      console.error("[admin] category create failed:", err);
      const message =
        err instanceof Error ? err.message : "Could not create category.";
      setCategoryError(message);
      throw new Error(message);
    } finally {
      setCategorySaving(false);
    }
  }

  async function handleRenameCategory(category: Category, name: string) {
    setCategorySaving(true);
    setCategoryError("");
    try {
      await renameCategory(category, name, products);
      await loadProducts();
      setCategories(await getCategories());
      setNotice({ type: "success", text: `"${category.name}" renamed successfully.` });
    } catch (err) {
      console.error("[admin] category rename failed:", err);
      setCategoryError(err instanceof Error ? err.message : "Could not rename category.");
    } finally {
      setCategorySaving(false);
    }
  }

  async function handleDeleteCategory(category: Category, replacementName?: string) {
    setCategorySaving(true);
    setCategoryError("");
    try {
      await deleteCategory(category, products, replacementName);
      await loadProducts();
      setCategories(await getCategories());
      setNotice({ type: "success", text: `"${category.name}" deleted.` });
    } catch (err) {
      console.error("[admin] category delete failed:", err);
      setCategoryError(err instanceof Error ? err.message : "Could not delete category.");
    } finally {
      setCategorySaving(false);
    }
  }

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  return (
    <div className="admin-page min-h-screen bg-[#FAF7F2] text-[#2B1D1A]">
      <Navbar />
      <main className="admin-shell">
        <AdminUI
          email={user?.email ?? undefined}
          importing={importing}
          showForm={showForm}
          counts={counts}
          notice={notice}
          error={error}
          products={products}
          loading={loading}
          busyProductId={busyProductId}
          categories={categoryNames}
          categoryManager={{
            categories,
            products,
            loading: categoryLoading,
            saving: categorySaving,
            error: categoryError,
            onCreate: async (name) => {
              await handleCreateCategory(name);
            },
            onRename: handleRenameCategory,
            onDelete: handleDeleteCategory,
          }}
          productForm={{
            editingId,
            draftId,
            form,
            image,
            imageSec,
            saving,
            categories: categoryNames,
            onChange: setForm,
            onImageChange: setImage,
            onSecondaryImageChange: setImageSec,
            onCreateCategory: handleCreateCategory,
            onSubmit: handleSubmit,
            onCancel: resetForm,
          }}
          onImport={() => void handleImport()}
          onRefreshClaims={() => {
            setNotice(null);
            void refreshClaims();
          }}
          onLogout={() => void handleLogout()}
          onToggleForm={() => {
            if (showForm) {
              resetForm();
            } else {
              setError("");
              setNotice(null);
              setShowForm(true);
            }
          }}
          onEdit={startEdit}
          onToggleStock={(product) => void handleToggleStock(product)}
          onDelete={(product) => void handleDelete(product)}
        />
      </main>
    </div>
  );
}
