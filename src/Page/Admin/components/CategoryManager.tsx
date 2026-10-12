import { useState } from "react";
import type { CategoryManagerProps } from "../adminTypes";

export function CategoryManager({
  categories,
  products,
  loading,
  saving,
  error,
  onCreate,
  onRename,
  onDelete,
}: CategoryManagerProps) {
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState("");
  const [replacementById, setReplacementById] = useState<Record<string, string>>({});
  const [actionError, setActionError] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAllCategories, setShowAllCategories] = useState(false);

  const productCount = (name: string) =>
    products.filter((product) => product.category === name).length;

  async function submitNewCategory(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setActionError("");
    try {
      await onCreate(newName);
      setNewName("");
    } catch (error) {
      setActionError(
        error instanceof Error
          ? error.message
          : "Could not create category. Please try again.",
      );
    }
  }

  async function submitRename(
    category: CategoryManagerProps["categories"][number],
  ) {
    setActionError("");
    try {
      await onRename(category, editingName);
      setEditingId(null);
      setEditingName("");
    } catch (error) {
      setActionError(
        error instanceof Error
          ? error.message
          : "Could not rename category. Please try again.",
      );
    }
  }

  async function confirmDelete(
    category: CategoryManagerProps["categories"][number],
  ) {
    const count = productCount(category.name);
    const replacement = replacementById[category.id];

    if (count > 0 && !replacement) {
      setActionError(
        "Choose a replacement category before deleting a category with products.",
      );
      return;
    }

    setActionError("");
    const message =
      count > 0
        ? `Move ${count} product${count === 1 ? "" : "s"} to "${replacement}" and delete "${category.name}"?`
        : `Delete "${category.name}"?`;

    if (window.confirm(message)) {
      try {
        await onDelete(category, replacement);
        setReplacementById((current) => {
          const next = { ...current };
          delete next[category.id];
          return next;
        });
      } catch (error) {
        setActionError(
          error instanceof Error
            ? error.message
            : "Could not delete category. Please try again.",
        );
      }
    }
  }

  return (
    <section className="mt-6 rounded-2xl border border-[#D4C7A9] bg-white p-4 shadow-xs sm:p-5">
      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls="category-manager-panel"
        onClick={() => setIsExpanded((expanded) => !expanded)}
        className="flex w-full items-center justify-between gap-4 text-left"
      >
        <span className="min-w-0">
          <span className="admin-eyebrow">Catalogue Settings</span>
          <span className="mt-0.5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="text-xl font-bold text-[#2B1D1A]">
              Manage Categories
            </span>
            <span className="text-sm font-semibold text-[#6E5C50]">
              ({categories.length})
            </span>
          </span>
          <span className="mt-1 block text-xs text-[#6E5C50] sm:text-sm">
            Add, rename, or safely reassign products before deleting a category.
          </span>
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={`h-5 w-5 shrink-0 text-[#A64B42] transition-transform duration-200 ${
            isExpanded ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {isExpanded && (
        <div id="category-manager-panel" className="mt-4">
          {loading && (
            <p className="mb-3 text-xs text-[#6E5C50]">
              Loading categories...
            </p>
          )}

          <form
            onSubmit={(e) => void submitNewCategory(e)}
            className="flex flex-col gap-2 sm:flex-row"
          >
            <label className="sr-only" htmlFor="new-category-name">
              New category name
            </label>
            <input
              id="new-category-name"
              value={newName}
              onChange={(event) => setNewName(event.target.value)}
              placeholder="New category name"
              disabled={saving || loading}
              className="min-h-11 min-w-0 flex-1 rounded-xl border border-[#D4C7A9] px-3 text-sm outline-none focus:border-[#A64B42] focus:ring-2 focus:ring-[#A64B42]/20 disabled:bg-[#F7F1EB]"
            />
            <button
              type="submit"
              disabled={saving || loading || !newName.trim()}
              className="min-h-11 rounded-xl bg-[#A64B42] px-5 text-sm font-bold text-white disabled:opacity-50"
            >
              {saving ? "Saving..." : "Add Category"}
            </button>
          </form>

          {(error || actionError) && (
            <p
              role="alert"
              className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700"
            >
              {error || actionError}
            </p>
          )}

          {!loading && categories.length === 0 && (
            <p className="mt-4 text-sm text-[#6E5C50]">No categories found.</p>
          )}

          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {(showAllCategories ? categories : categories.slice(0, 3)).map((category) => {
              const count = productCount(category.name);
              const isEditing = editingId === category.id;
              const replacementOptions = categories.filter(
                (item) => item.id !== category.id,
              );
              const replacement = replacementById[category.id] ?? "";

              return (
                <div
                  key={category.id}
                  className="min-w-0 rounded-xl border border-[#EADFD5] bg-[#FAF7F2] p-3"
                >
                  {isEditing ? (
                    <div className="flex flex-col gap-2">
                      <label
                        className="sr-only"
                        htmlFor={`edit-category-${category.id}`}
                      >
                        Category name
                      </label>
                      <input
                        id={`edit-category-${category.id}`}
                        value={editingName}
                        onChange={(event) => setEditingName(event.target.value)}
                        disabled={saving}
                        className="min-h-10 rounded-lg border border-[#D4C7A9] bg-white px-3 text-sm outline-none focus:border-[#A64B42]"
                      />
                      <div className="flex gap-2">
                        <button
                          type="button"
                          disabled={saving || !editingName.trim()}
                          onClick={() => void submitRename(category)}
                          className="rounded-lg bg-[#A64B42] px-3 py-2 text-xs font-bold text-white disabled:opacity-50"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          disabled={saving}
                          onClick={() => setEditingId(null)}
                          className="rounded-lg border border-[#D4C7A9] bg-white px-3 py-2 text-xs font-bold text-[#2B1D1A]"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate font-bold text-[#2B1D1A]">
                          {category.name}
                        </p>
                        <p className="text-xs text-[#6E5C50]">
                          {count} product{count === 1 ? "" : "s"}
                        </p>
                      </div>
                      <div className="flex shrink-0 gap-1.5">
                        <button
                          type="button"
                          disabled={saving}
                          onClick={() => {
                            setEditingId(category.id);
                            setEditingName(category.name);
                          }}
                          className="rounded-lg border border-[#D4C7A9] bg-white px-2.5 py-2 text-xs font-bold text-[#2B1D1A]"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          disabled={
                            saving ||
                            (count > 0 && replacementOptions.length === 0)
                          }
                          onClick={() => void confirmDelete(category)}
                          className="rounded-lg bg-red-600 px-2.5 py-2 text-xs font-bold text-white disabled:opacity-50"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  )}

                  {!isEditing && count > 0 && replacementOptions.length > 0 && (
                    <label className="mt-2 flex min-w-0 items-center gap-2 text-xs text-[#6E5C50]">
                      <span className="shrink-0">Move products to</span>
                      <select
                        value={replacement}
                        onChange={(event) =>
                          setReplacementById((current) => ({
                            ...current,
                            [category.id]: event.target.value,
                          }))
                        }
                        className="min-w-0 flex-1 rounded-lg border border-[#D4C7A9] bg-white px-2 py-1.5 text-xs"
                      >
                        <option value="">Choose category...</option>
                        {replacementOptions.map((option) => (
                          <option key={option.id} value={option.name}>
                            {option.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}
                </div>
              );
            })}
          </div>

          {categories.length > 3 && (
            <button
              type="button"
              aria-expanded={showAllCategories}
              onClick={() => setShowAllCategories((v) => !v)}
              className="mt-3 inline-flex items-center gap-2 rounded-lg border border-[#D4C7A9] bg-white px-3 py-2 text-xs font-semibold text-[#2B1D1A] transition-colors hover:bg-[#FAF7F2]"
            >
              {showAllCategories ? "Show less" : "Show all categories"}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className={`h-4 w-4 transition-transform ${showAllCategories ? "-rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          )}
        </div>
      )}
    </section>
  );
}
