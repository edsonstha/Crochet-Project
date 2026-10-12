import type { FormEvent } from "react";

import type { ImageSlotValue } from "../../component/ImageUploadField";
import type { Category } from "../../services/categoryService";

export type Notice = { type: "success" | "error"; text: string } | null;

export type ProductFormValues = {
  name: string;
  price: string;
  category: string;
  description: string;
  available: boolean;
  keywordText: string;
};

export type AdminCounts = {
  total: number;
  inStock: number;
  outOfStock: number;
};

export type ProductFormProps = {
  editingId: string | null;
  draftId: string;
  form: ProductFormValues;
  image: ImageSlotValue;
  imageSec: ImageSlotValue;
  saving: boolean;
  categories: string[];
  onChange: (values: ProductFormValues) => void;
  onImageChange: (value: ImageSlotValue) => void;
  onSecondaryImageChange: (value: ImageSlotValue) => void;
  onCreateCategory: (name: string) => Promise<string>;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
};

export type CategoryManagerProps = {
  categories: Category[];
  products: { category: string }[];
  loading: boolean;
  saving: boolean;
  error: string;
  onCreate: (name: string) => Promise<void>;
  onRename: (category: Category, name: string) => Promise<void>;
  onDelete: (category: Category, replacementName?: string) => Promise<void>;
};
