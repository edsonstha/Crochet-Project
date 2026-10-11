const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
const CLOUDINARY_UPLOAD_URL = CLOUD_NAME
  ? `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`
  : "";

export const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
] as const;

export const ACCEPTED_IMAGE_EXTENSIONS = ".jpg,.jpeg,.png,.webp,.gif,.avif";
export const ACCEPTED_IMAGE_LABEL = "JPG, PNG, WEBP, GIF or AVIF";
export const MAX_IMAGE_SIZE_MB = 5;
export const MAX_IMAGE_SIZE_BYTES = MAX_IMAGE_SIZE_MB * 1024 * 1024;

export type UploadProgressCallback = (percent: number) => void;

export function validateImageFile(file: File): string | null {
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type as (typeof ACCEPTED_IMAGE_TYPES)[number])) {
    return `Unsupported file type "${file.type || "unknown"}". Use ${ACCEPTED_IMAGE_LABEL}.`;
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return `"${file.name}" is ${(file.size / 1024 / 1024).toFixed(1)} MB. Images must be ${MAX_IMAGE_SIZE_MB} MB or smaller.`;
  }

  return null;
}

type CloudinaryUploadResponse = {
  secure_url?: string;
  public_id?: string;
  error?: { message?: string };
};

export function uploadProductImage(
  file: File,
  productId: string,
  onProgress?: UploadProgressCallback,
): Promise<{ url: string; path: string }> {
  const validationError = validateImageFile(file);

  if (validationError) return Promise.reject(new Error(validationError));
  if (!CLOUD_NAME || !UPLOAD_PRESET) {
    return Promise.reject(
      new Error(
        "Cloudinary is not configured. Add VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET to .env.local.",
      ),
    );
  }

  const body = new FormData();
  body.append("file", file);
  body.append("upload_preset", UPLOAD_PRESET);
  body.append("folder", `shrestha-crochet/products/${productId}`);

  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open("POST", CLOUDINARY_UPLOAD_URL);

    request.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        onProgress?.(Math.round((event.loaded / event.total) * 100));
      }
    };

    request.onerror = () => reject(new Error("Image upload failed. Check your connection and try again."));
    request.onload = () => {
      let result: CloudinaryUploadResponse;

      try {
        result = JSON.parse(request.responseText) as CloudinaryUploadResponse;
      } catch {
        reject(new Error("Cloudinary returned an invalid upload response."));
        return;
      }

      if (request.status < 200 || request.status >= 300 || !result.secure_url || !result.public_id) {
        reject(new Error(result.error?.message ?? "Cloudinary rejected the image upload."));
        return;
      }

      resolve({ url: result.secure_url, path: result.public_id });
    };

    request.send(body);
  });
}
