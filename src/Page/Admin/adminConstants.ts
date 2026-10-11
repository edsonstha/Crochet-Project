import type { ImageSlotValue } from "../../component/ImageUploadField";
import type { ProductFormValues } from "./adminTypes";

export const CATEGORIES = [
  "Toys",
  "Bags",
  "Dolls",
  "Rattles",
  "Teethers",
  "Clothing",
  "Accessories",
  "Other",
];

export const EMPTY_IMAGE: ImageSlotValue = {
  url: "",
  path: null,
  pending: false,
};

export const EMPTY_FORM: ProductFormValues = {
  name: "",
  price: "",
  category: CATEGORIES[0],
  description: "",
  available: true,
  keywordText: "",
};

export function randomDraftId(): string {
  return `draft-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function keywordsFromText(text: string): string[] {
  return text
    .split(",")
    .map((keyword) => keyword.trim())
    .filter(Boolean);
}
