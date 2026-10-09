import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { useEffect, useState, type FormEvent } from "react";
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../services/productService";
import type { Product } from "../data/Products";
import { uploadProductImage } from "../services/cloudinaryService";

export function Admin() {
  const navigate = useNavigate();

  async function handleLogout() {
    await signOut(auth);
    navigate("/login");
  }

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "Toys",
    src: "",
    sec: "",
    description: "",
    available: true,
    keyword: [] as string[],
  });
  async function loadProducts() {
    try {
      setError("");
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      console.error(error);
      setError("Failed to load products. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);
//   async function handleMigration() {
//     const confirmed = window.confirm(
//       "Upload all sample products to Firestore?",
//     );

//     if (!confirmed) return;

//     try {
//       setError("");
//       const count = await migrateProducts();
//       await loadProducts();
//       alert(`${count} products uploaded successfully!`);
//     } catch (error) {
//       console.error(error);
//       setError(
//         error instanceof Error ? error.message : "Failed to upload products.",
//       );
//     }
//   }

  async function handleAddProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");

      // Upload a newly selected image first.
      // If no new image is selected, keep the existing path or URL.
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

      setForm({
        name: "",
        price: "",
        category: "Toys",
        src: "",
        sec: "",
        description: "",
        available: true,
        keyword: [],
      });

      setSelectedImage(null);
      setShowForm(false);
      setEditingId(null);

      await loadProducts();

      alert(
        editingId
          ? "Product updated successfully!"
          : "Product added successfully!",
      );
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

  return (
    <div>
      <div className="min-h-screen bg-[#FAF7F2] p-8 text-[#2B1D1A]">
        <h1 className="text-3xl font-bold">𝒮𝒽𝓇𝑒𝓈𝓉𝒽𝒶 CROCHET</h1>
        <p className="mt-2">Welcome to your admin dashboard.</p>

        {/* <button
          onClick={handleMigration}
          className="mt-6 rounded-xl bg-[#A64B42] px-5 py-3 font-bold text-white"
        >
          Import Sample Products
        </button> */}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">Product Dashboard</h2>
            <p className="mt-1 text-sm text-gray-600">
              Manage your Shrestha Crochet products.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setSelectedImage(null);
              if (showForm) {
                setShowForm(false);
                setEditingId(null);
                setForm({
                  name: "",
                  price: "",
                  category: "Toys",
                  src: "",
                  sec: "",
                  description: "",
                  available: true,
                  keyword: [],
                });
              } else {
                setEditingId(null);
                setForm({
                  name: "",
                  price: "",
                  category: "Toys",
                  src: "",
                  sec: "",
                  description: "",
                  available: true,
                  keyword: [],
                });
                setShowForm(true);
              }
            }}
            className="rounded-xl bg-[#A64B42] px-5 py-3 font-bold text-white"
          >
            {showForm ? "Cancel" : "+ Add Product"}
          </button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Products</p>
            <p className="mt-2 text-3xl font-bold">{products.length}</p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">In Stock</p>
            <p className="mt-2 text-3xl font-bold">
              {products.filter((product) => product.available).length}
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Out of Stock</p>
            <p className="mt-2 text-3xl font-bold">
              {products.filter((product) => !product.available).length}
            </p>
          </div>
        </div>

        {showForm && (
          <form
            onSubmit={handleAddProduct}
            className="mt-6 space-y-4 rounded-2xl border border-[#E5D8CC] bg-white p-6 shadow-sm"
          >
            <h3 className="text-xl font-bold">
              {editingId ? "Edit Product" : "Add a New Product"}
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1 block text-sm font-medium">
                  Product Name *
                </span>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Crochet Bunny Toy"
                  className="w-full rounded-lg border p-3"
                />
              </label>

              <label className="block">
                <span className="mb-1 block text-sm font-medium">
                  Price (Rs.) *
                </span>
                <input
                  required
                  type="number"
                  min="1"
                  step="1"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  placeholder="1000"
                  className="w-full rounded-lg border p-3"
                />
              </label>

              <label className="block">
                <span className="mb-1 block text-sm font-medium">
                  Category *
                </span>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  className="w-full rounded-lg border p-3"
                >
                  <option value="Toys">Toys</option>
                  <option value="Bags">Bags</option>
                  <option value="Dolls">Dolls</option>
                  <option value="Rattles">Rattles</option>
                  <option value="Teethers">Teethers</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Other">Other</option>
                </select>
              </label>

              <label className="block">
                <span className="mb-1 block text-sm font-medium">
                  Image Path *
                </span>
                <input
                  required
                  value={form.src}
                  onChange={(e) => setForm({ ...form, src: e.target.value })}
                  placeholder="/items/product12.png"
                  className="w-full rounded-lg border p-3"
                />

                <div className="block">
                  <label
                    htmlFor="product-image"
                    className="mb-1 block text-sm font-medium"
                  >
                    Upload Product Image
                  </label>
                  <input
                    id="product-image"
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(event) =>
                      setSelectedImage(event.target.files?.[0] ?? null)
                    }
                    className="w-full rounded-lg border p-3"
                  />
                  <p className="mt-1 text-sm text-gray-500">
                    JPG, PNG, or WebP. Maximum 5 MB.
                  </p>
                </div>
              </label>

              <label className="block sm:col-span-2">
                <span className="mb-1 block text-sm font-medium">
                  Second Image Path (optional)
                </span>
                <input
                  value={form.sec}
                  onChange={(e) => setForm({ ...form, sec: e.target.value })}
                  placeholder="/items/product12.1.png"
                  className="w-full rounded-lg border p-3"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="mb-1 block text-sm font-medium">
                  Description *
                </span>
                <textarea
                  required
                  rows={4}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Describe your handmade crochet product..."
                  className="w-full rounded-lg border p-3"
                />
              </label>
            </div>

            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={form.available}
                onChange={(e) =>
                  setForm({ ...form, available: e.target.checked })
                }
                className="h-4 w-4"
              />
              <span className="text-sm font-medium">Product is in stock</span>
            </label>

            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-[#A64B42] px-6 py-3 font-bold text-white disabled:opacity-60"
            >
              {saving
                ? "Saving Product..."
                : editingId
                  ? "Update Product"
                  : "Save Product"}
            </button>
          </form>
        )}

        <section className="mt-10">
          <h2 className="text-2xl font-bold">Manage Products</h2>
          {loading && <p className="mt-4">Loading products...</p>}

          {error && <p className="mt-4 text-red-600">{error}</p>}

          {!loading && !error && products.length === 0 && (
            <p className="mt-4">No products found in Firestore yet.</p>
          )}

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <div key={product.id} className="rounded-xl border bg-white p-4">
                <h3 className="font-bold">{product.name}</h3>
                <img
                  src={product.src || "/placeholder.png"}
                  alt={product.name}
                  className="mb-3 h-40 w-full rounded-lg object-cover"
                />
                <p className="mt-2">Rs. {product.price}</p>
                <p className="text-sm">{product.category}</p>
                <p className="text-sm">
                  {product.available ? "In Stock" : "Out of Stock"}
                </p>
                <button
                  onClick={() => {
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
                  }}
                  className="mt-4 mr-2 rounded-lg bg-[#A64B42] px-4 py-2 text-white"
                >
                  Edit
                </button>
                <button
                  onClick={async () => {
                    const confirmed = window.confirm(`Delete ${product.name}?`);

                    if (!confirmed) return;

                    try {
                      await deleteProduct(product.id);
                      await loadProducts();
                    } catch (error) {
                      console.error(error);
                      setError("Failed to delete product.");
                    }
                  }}
                  className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-white"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </section>
        <button
          onClick={handleLogout}
          className="mt-6 rounded-xl bg-[#A64B42] px-5 py-3 font-bold text-white"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
