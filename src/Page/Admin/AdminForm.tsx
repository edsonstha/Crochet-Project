import type { ChangeEvent, FormEvent } from "react";
import type { Product } from "../../data/Products";

export type ProductFormData = Omit<Product, "id" | "src" | "sec"> & {
  src: string;
  sec: string;
};

type AdminFormProps = {
  form: ProductFormData;
  editingId: string | null;
  saving: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onChange: (field: keyof ProductFormData, value: string | boolean) => void;
  onImageChange: (event: ChangeEvent<HTMLInputElement>) => void;
};

export function AdminForm({
  form,
  editingId,
  saving,
  onSubmit,
  onChange,
  onImageChange,
}: AdminFormProps) {
  return (
    <form onSubmit={onSubmit} className="admin-form">
      <div className="admin-form-heading">
        <p className="admin-kicker">Catalog editor</p>
        <h3 className="admin-form-title">
          {editingId ? "Edit Product" : "Add a New Product"}
        </h3>
        <p className="admin-form-description">
          Add the details customers need to discover your handmade product.
        </p>
      </div>

      <div className="form-grid">
        <label className="form-field">
          <span>Product Name *</span>
          <input
            required
            value={form.name}
            onChange={(event) => onChange("name", event.target.value)}
            placeholder="Crochet Bunny Toy"
          />
        </label>

        <label className="form-field">
          <span>Price (Rs.) *</span>
          <input
            required
            type="number"
            min="1"
            step="1"
            value={form.price}
            onChange={(event) => onChange("price", event.target.value)}
            placeholder="1000"
          />
        </label>

        <label className="form-field">
          <span>Category *</span>
          <select
            value={form.category}
            onChange={(event) => onChange("category", event.target.value)}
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

        <label className="form-field">
          <span>Image Path *</span>
          <input
            value={form.src}
            onChange={(event) => onChange("src", event.target.value)}
            placeholder="/items/product12.png"
          />
          <p className="field-help">
            Use an existing path, or upload an image below.
          </p>
        </label>

        <label className="form-field full">
          <span>Upload Product Image</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={onImageChange}
          />
          <p className="field-help">JPG, PNG, or WebP. Maximum 5 MB.</p>
        </label>

        <label className="form-field full">
          <span>Second Image Path (optional)</span>
          <input
            value={form.sec}
            onChange={(event) => onChange("sec", event.target.value)}
            placeholder="/items/product12.1.png"
          />
        </label>

        <label className="form-field full">
          <span>Description *</span>
          <textarea
            required
            rows={4}
            value={form.description}
            onChange={(event) => onChange("description", event.target.value)}
            placeholder="Describe your handmade crochet product..."
          />
        </label>
      </div>

      <label className="stock-toggle">
        <input
          type="checkbox"
          checked={form.available}
          onChange={(event) => onChange("available", event.target.checked)}
        />
        <span>Product is in stock</span>
      </label>

      <div className="admin-form-actions">
        <button type="submit" disabled={saving} className="admin-button">
          {saving
            ? "Saving Product..."
            : editingId
              ? "Update Product"
              : "Save Product"}
        </button>
      </div>
    </form>
  );
}
