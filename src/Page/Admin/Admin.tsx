import { signOut } from "firebase/auth";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import type { Product } from "../../data/Products";
import { auth } from "../../firebase";
import { uploadProductImage } from "../../services/cloudinaryService";
import {
  addProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from "../../services/productService";
import { AdminForm, type ProductFormData } from "./AdminForm";
import { ProductCard } from "../ProductCard";
import "./Admin.css";

const emptyForm: ProductFormData = {
  name: "",
  price: "",
  category: "Toys",
  src: "",
  sec: "",
  description: "",
  available: true,
  keyword: [],
};

export function Admin() {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [form, setForm] = useState<ProductFormData>(emptyForm);

  async function handleLogout() {
    await signOut(auth);
    navigate("/login");
  }

  async function loadProducts() {
    try {
      setError("");
      setProducts(await getProducts());
    } catch (error) {
      console.error(error);
      setError("Failed to load products. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setSelectedImage(null);
    setEditingId(null);
    setForm(emptyForm);
  }

  function toggleForm() {
    if (showForm) {
      setShowForm(false);
      resetForm();
      return;
    }

    resetForm();
    setShowForm(true);
  }

  function handleFormChange(field: keyof ProductFormData, value: string | boolean) {
    setForm((currentForm) => ({ ...currentForm, [field]: value }));
  }

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    setSelectedImage(event.target.files?.[0] ?? null);
  }

  useEffect(() => {
    loadProducts();
  }, []);

  async function handleSaveProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const wasEditing = Boolean(editingId);

    try {
      setSaving(true);
      setError("");

      if (!selectedImage && !form.src.trim()) {
        setError("Add an image path or upload a product image.");
        setSaving(false);
        return;
      }

      const imageUrl = selectedImage
        ? await uploadProductImage(selectedImage)
        : form.src.trim();
      const productData = {
        ...form,
        name: form.name.trim(),
        price: form.price.trim(),
        category: form.category.trim(),
        src: imageUrl,
        sec: form.sec.trim(),
        description: form.description.trim(),
      };

      if (editingId) {
        await updateProduct(editingId, productData);
      } else {
        await addProduct(productData);
      }

      resetForm();
      setShowForm(false);
      await loadProducts();
      alert(wasEditing ? "Product updated successfully!" : "Product added successfully!");
    } catch (error) {
      console.error(error);
      setError(
        error instanceof Error
          ? error.message
          : "Failed to save product. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  }

  function handleEdit(product: Product) {
    setSelectedImage(null);
    setForm({
      name: product.name,
      price: product.price,
      category: product.category,
      src: product.src || "",
      sec: product.sec || "",
      description: product.description,
      available: product.available,
      keyword: product.keyword || [],
    });
    setEditingId(product.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(product: Product) {
    if (!window.confirm(`Delete ${product.name}?`)) return;

    try {
      await deleteProduct(product.id);
      await loadProducts();
    } catch (error) {
      console.error(error);
      setError("Failed to delete product.");
    }
  }

  const inStockCount = products.filter((product) => product.available).length;
  const outOfStockCount = products.length - inStockCount;

  return (
    <main className="admin-page">
      <div className="admin-shell">
        <header className="admin-hero">
          <div className="admin-hero-content">
            <p className="admin-kicker">Admin dashboard</p>
            <h1 className="admin-title">Shrestha Crochet</h1>
            <p className="admin-subtitle">
              Manage products, stock status, images, and details from one clean
              workspace.
            </p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="admin-button secondary"
          >
            Logout
          </button>
        </header>

        <div className="admin-section-header">
          <div>
            <h2>Product Dashboard</h2>
            <p>Keep your handmade crochet catalog fresh and easy to browse.</p>
          </div>
          <button type="button" onClick={toggleForm} className="admin-button">
            {showForm ? "Cancel" : "+ Add Product"}
          </button>
        </div>

        <section className="admin-stats" aria-label="Product stats">
          <div className="stat-card">
            <p className="stat-label">Total Products</p>
            <p className="stat-value">{products.length}</p>
          </div>
          <div className="stat-card">
            <p className="stat-label">In Stock</p>
            <p className="stat-value">{inStockCount}</p>
          </div>
          <div className="stat-card">
            <p className="stat-label">Out of Stock</p>
            <p className="stat-value">{outOfStockCount}</p>
          </div>
        </section>

        {showForm && (
          <AdminForm
            form={form}
            editingId={editingId}
            saving={saving}
            onSubmit={handleSaveProduct}
            onChange={handleFormChange}
            onImageChange={handleImageChange}
          />
        )}

        <section className="admin-products">
          <div className="admin-products-heading">
            <div>
              <p className="admin-kicker">Your catalog</p>
              <h2 className="admin-products-title">Manage Products</h2>
            </div>
            {!loading && !error && products.length > 0 && (
              <span className="catalog-count">{products.length} items</span>
            )}
          </div>

          {loading && (
            <p className="admin-message" role="status" aria-live="polite">
              Loading products...
            </p>
          )}
          {error && (
            <p className="admin-error" role="alert">
              {error}
            </p>
          )}
          {!loading && !error && products.length === 0 && (
            <p className="admin-message">No products found in Firestore yet.</p>
          )}

          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
