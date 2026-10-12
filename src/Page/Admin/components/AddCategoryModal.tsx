import { useState } from "react";

type AddCategoryModalProps = {
  open: boolean;
  saving: boolean;
  error: string;
  onSave: (name: string) => Promise<void>;
  onClose: () => void;
};

export function AddCategoryModal({
  open,
  saving,
  error,
  onSave,
  onClose,
}: AddCategoryModalProps) {
  const [name, setName] = useState("");

  if (!open) return null;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await onSave(name);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 px-4"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !saving) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-category-title"
        className="w-full max-w-md rounded-2xl border border-[#D4C7A9] bg-white p-5 shadow-2xl sm:p-6"
      >
        <h2 id="add-category-title" className="text-lg font-bold text-[#2B1D1A]">
          Add New Category
        </h2>
        <p className="mt-1 text-sm text-[#6E5C50]">
          Create a category without leaving the product form.
        </p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <label className="block">
            <span className="mb-1 block text-sm font-semibold text-[#2B1D1A]">
              Category name
            </span>
            <input
              autoFocus
              value={name}
              onChange={(event) => setName(event.target.value)}
              disabled={saving}
              required
              placeholder="e.g. Home Decor"
              className="w-full rounded-xl border border-[#D4C7A9] px-3 py-2.5 text-sm outline-none focus:border-[#A64B42] focus:ring-2 focus:ring-[#A64B42]/20 disabled:bg-[#F7F1EB]"
            />
          </label>

          {error && (
            <p
              role="alert"
              className="rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700"
            >
              {error}
            </p>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="rounded-xl border border-[#D4C7A9] bg-white px-4 py-2.5 text-sm font-bold text-[#2B1D1A] disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || !name.trim()}
              className="rounded-xl bg-[#A64B42] px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Category"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
