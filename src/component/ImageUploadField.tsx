import { useEffect, useRef, useState, type ChangeEvent } from "react";

import {
  ACCEPTED_IMAGE_EXTENSIONS,
  ACCEPTED_IMAGE_LABEL,
  MAX_IMAGE_SIZE_MB,
  uploadProductImage,
  validateImageFile,
} from "../services/cloudinaryService";

export type ImageSlotValue = {
  /** Download URL (or legacy public path) shown on the product. */
  url: string;
  /** Cloudinary public ID, when the file was uploaded by this app. */
  path: string | null;
  /** True when the file is uploaded but not yet stored on the Firestore document. */
  pending: boolean;
};

type Props = {
  /** Used to organize the Cloudinary upload folder. */
  productId: string;
  label: string;
  hint?: string;
  disabled?: boolean;
  value: ImageSlotValue;
  onChange: (value: ImageSlotValue) => void;
};

const EMPTY: ImageSlotValue = { url: "", path: null, pending: false };

export function ImageUploadField({
  productId,
  label,
  hint,
  disabled = false,
  value,
  onChange,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const previewRef = useRef<string | null>(null);

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  function revokePreview() {
    if (previewRef.current) {
      URL.revokeObjectURL(previewRef.current);
      previewRef.current = null;
    }
  }

  useEffect(
    () => () => {
      revokePreview();
    },
    [],
  );

  function resetInput() {
    if (inputRef.current) inputRef.current.value = "";
  }

  function clearSlot() {
    revokePreview();
    setPreviewUrl(null);
    setProgress(0);
    setError("");
    onChange(EMPTY);
  }

  async function handleFileSelected(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    const validationError = validateImageFile(file);

    if (validationError) {
      setError(validationError);
      resetInput();
      return;
    }

    setError("");

    // Local preview only. The object URL is never written to Firestore.
    revokePreview();
    const objectUrl = URL.createObjectURL(file);
    previewRef.current = objectUrl;
    setPreviewUrl(objectUrl);
    setProgress(0);
    setUploading(true);

    try {
      const { url, path } = await uploadProductImage(
        file,
        productId,
        setProgress,
      );
      onChange({ url, path, pending: true });
    } catch (uploadError) {
      console.error("[ImageUploadField] upload failed:", uploadError);
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "Image upload failed. Please try again.",
      );
      revokePreview();
      setPreviewUrl(null);
    } finally {
      setUploading(false);
      resetInput();
    }
  }

  async function handleRemove() {
    if (disabled || uploading) return;

    clearSlot();
  }

  const displayedImage = previewUrl ?? value.url ?? "";
  const hasImage = Boolean(displayedImage);
  const isBusy = uploading || disabled;

  return (
    <div className="block sm:col-span-2">
      <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
        <span className="block text-sm font-medium">{label}</span>

        {value.pending && (
          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
            Uploaded — save the product to publish
          </span>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_IMAGE_EXTENSIONS}
        onChange={handleFileSelected}
        disabled={isBusy}
        className="hidden"
        data-testid={`image-input-${label}`}
      />

      <div className="rounded-xl border border-dashed border-[#D4C7A9] bg-[#FAF7F2] p-3">
        {hasImage ? (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <img
              src={displayedImage}
              alt={`${label} preview`}
              className="h-25 w-50 max-w-[120px] rounded-lg border border-[#E6DED2] bg-white object-cover"
            />

            <div className="flex flex-col items-start gap-2">
              <p className="font-quicksand text-xs text-[#6E5C50]">
                {uploading
                  ? `Uploading... ${progress}%`
                  : previewUrl
                    ? "New image selected"
                    : "Current product image"}
              </p>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => inputRef.current?.click()}
                  className="rounded-lg border border-[#D4C7A9] bg-white px-4 py-2 text-sm font-semibold text-[#2B1D1A] transition-colors hover:bg-[#A64B42]/10 disabled:opacity-60"
                >
                  {uploading ? "Uploading..." : "Replace image"}
                </button>

                <button
                  type="button"
                  disabled={isBusy}
                  onClick={handleRemove}
                  className="rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-60"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 py-6 text-center">
            <p className="font-quicksand text-sm text-[#6E5C50]">
              No image selected yet.
            </p>

            <button
              type="button"
              disabled={isBusy}
              onClick={() => inputRef.current?.click()}
              className="rounded-lg bg-[#A64B42] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#8B3D35] disabled:opacity-60"
            >
              {uploading ? `Uploading... ${progress}%` : "Upload Image"}
            </button>
          </div>
        )}

        {uploading && (
          <div className="mt-3">
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#E6DED2]">
              <div
                className="h-full rounded-full bg-[#A64B42] transition-all duration-200"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}
      </div>

      <p className="mt-1 text-xs text-[#8A7A70]">
        {hint ??
          `JPG, PNG, WEBP, GIF or AVIF up to ${MAX_IMAGE_SIZE_MB} MB. The file is uploaded to Cloudinary.`}
      </p>

      {error && (
        <p className="mt-1 text-xs font-semibold text-red-600" role="alert">
          {error} ({ACCEPTED_IMAGE_LABEL}, max {MAX_IMAGE_SIZE_MB} MB)
        </p>
      )}
    </div>
  );
}
