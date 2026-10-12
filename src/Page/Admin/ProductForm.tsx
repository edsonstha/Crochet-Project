import { useState, type ChangeEvent } from "react";

import { ImageUploadField } from "../../component/ImageUploadField";
import { AddCategoryModal } from "./components/AddCategoryModal";
import type { ProductFormProps } from "./adminTypes";

export function ProductForm({
  editingId,
  draftId,
  form,
  image,
  imageSec,
  saving,
  categories,
  onChange,
  onImageChange,
  onSecondaryImageChange,
  onCreateCategory,
  onSubmit,
  onCancel,
}: ProductFormProps) {
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [categorySaving, setCategorySaving] = useState(false);
  const [categoryError, setCategoryError] = useState("");

  const updateField =
    (field: keyof typeof form) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const value =
        event.currentTarget instanceof HTMLInputElement &&
        event.currentTarget.type === "checkbox"
          ? event.currentTarget.checked
          : event.currentTarget.value;
      onChange({ ...form, [field]: value });
    };

  return (
    <>
      <form
        onSubmit={onSubmit}
        className="admin-form mt-6 space-y-4 rounded-2xl border border-[#E5D8CC] bg-white p-5 shadow-sm sm:p-6"
      >
      <div className="admin-form-heading">
        <span className="admin-eyebrow">{editingId ? "Editing item" : "New item"}</span>
        <h3 className="text-xl font-bold">{editingId ? "Edit Product" : "Add a New Product"}</h3>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Product Name *</span>
          <input required value={form.name} onChange={updateField("name")} placeholder="Crochet Bunny Toy" className="w-full rounded-lg border p-3" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Price (Rs.) *</span>
          <input required type="number" min="1" step="1" value={form.price} onChange={updateField("price")} placeholder="1000" className="w-full rounded-lg border p-3" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Category *</span>
          <select
            value={form.category}
            onChange={(event) => {
              if (event.target.value === "__add_new_category__") {
                setCategoryError("");
                setCategoryModalOpen(true);
                return;
              }
              updateField("category")(event);
            }}
            className="w-full rounded-lg border p-3"
          >
            {categories.map((category) => <option key={category} value={category}>{category}</option>)}
            <option value="__add_new_category__">+ Add new category</option>
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Search keywords (comma separated)</span>
          <input value={form.keywordText} onChange={updateField("keywordText")} placeholder="bunny, toy, amigurumi" className="w-full rounded-lg border p-3" />
        </label>
        <ImageUploadField productId={editingId ?? draftId} label="Product Image *" disabled={saving} value={image} onChange={onImageChange} />
        <ImageUploadField productId={editingId ?? draftId} label="Second Image (optional)" hint="Optional extra photo shown in the product page gallery." disabled={saving} value={imageSec} onChange={onSecondaryImageChange} />
        <label className="block sm:col-span-2">
          <span className="mb-1 block text-sm font-medium">Description *</span>
          <textarea required rows={4} value={form.description} onChange={updateField("description")} placeholder="Describe your handmade crochet product..." className="w-full rounded-lg border p-3" />
        </label>
      </div>

      <label className="flex items-center gap-3">
        <input type="checkbox" checked={form.available} onChange={updateField("available")} className="h-4 w-4" />
        <span className="text-sm font-medium">Product is in stock</span>
      </label>

      <div className="admin-form-actions flex flex-wrap gap-3">
        <button type="submit" disabled={saving} className="rounded-xl bg-[#A64B42] px-6 py-3 font-bold text-white disabled:opacity-60">
          {saving ? "Saving Product..." : editingId ? "Update Product" : "Save Product"}
        </button>
        <button type="button" onClick={onCancel} disabled={saving} className="rounded-xl border border-[#D4C7A9] bg-white px-6 py-3 font-bold text-[#2B1D1A] disabled:opacity-60">
          Cancel
        </button>
      </div>
      </form>

      <AddCategoryModal
        key={categoryModalOpen ? "open" : "closed"}
        open={categoryModalOpen}
        saving={categorySaving}
        error={categoryError}
        onClose={() => {
          if (!categorySaving) setCategoryModalOpen(false);
        }}
        onSave={async (name) => {
          setCategorySaving(true);
          setCategoryError("");
          try {
            const createdName = await onCreateCategory(name);
            onChange({ ...form, category: createdName });
            setCategoryModalOpen(false);
          } catch (error) {
            setCategoryError(
              error instanceof Error
                ? error.message
                : "Could not create category. Please try again.",
            );
          } finally {
            setCategorySaving(false);
          }
        }}
      />
    </>
  );
}
