import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Cropper, { type Area, type Point } from "react-easy-crop";

const CROP_ASPECT = 4 / 3;
const OUTPUT_WIDTH = 1200;
const OUTPUT_HEIGHT = 900;
const PREVIEW_WIDTH = 240;
const PREVIEW_HEIGHT = 180;

type Props = {
  open: boolean;
  imageSrc: string | null;
  label: string;
  progress: number;
  onCancel: () => void;
  onSave: (file: File) => Promise<void>;
  onSaved: () => void;
};

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () =>
      reject(new Error("Could not read the selected image. Please choose it again."));
    image.src = src;
  });
}

function drawCrop(
  image: HTMLImageElement,
  area: Area,
  width: number,
  height: number,
): HTMLCanvasElement {
  if (area.width <= 0 || area.height <= 0) {
    throw new Error("Could not determine the crop area. Please adjust the image.");
  }

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Your browser does not support image cropping.");
  }

  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, width, height);

  const scaleX = width / area.width;
  const scaleY = height / area.height;

  context.drawImage(
    image,
    -area.x * scaleX,
    -area.y * scaleY,
    image.naturalWidth * scaleX,
    image.naturalHeight * scaleY,
  );

  return canvas;
}

async function createCroppedFile(imageSrc: string, area: Area): Promise<File> {
  const image = await loadImage(imageSrc);
  const canvas = drawCrop(image, area, OUTPUT_WIDTH, OUTPUT_HEIGHT);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((result) => {
      if (result) resolve(result);
      else reject(new Error("Could not generate the cropped image."));
    }, "image/jpeg", 0.92);
  });

  return new File([blob], `cropped-${Date.now()}.jpg`, { type: "image/jpeg" });
}

export function ImageCropper({
  open,
  imageSrc,
  label,
  progress,
  onCancel,
  onSave,
  onSaved,
}: Props) {
  const [crop, setCrop] = useState<Point>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [imageElement, setImageElement] = useState<HTMLImageElement | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open || !imageSrc) return;

    let cancelled = false;

    loadImage(imageSrc)
      .then((image) => {
        if (!cancelled) setImageElement(image);
      })
      .catch((loadError) => {
        if (!cancelled) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Could not read the selected image.",
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [open, imageSrc]);

  useEffect(() => {
    if (!imageElement || !croppedAreaPixels) return;

    const timer = window.setTimeout(() => {
      try {
        setPreviewUrl(
          drawCrop(imageElement, croppedAreaPixels, PREVIEW_WIDTH, PREVIEW_HEIGHT).toDataURL(
            "image/jpeg",
            0.8,
          ),
        );
      } catch {
        setPreviewUrl("");
      }
    }, 100);

    return () => window.clearTimeout(timer);
  }, [imageElement, croppedAreaPixels]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !saving) onCancel();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, saving, onCancel]);

  const handleCropComplete = useCallback((_area: Area, areaPixels: Area) => {
    setCroppedAreaPixels(areaPixels);
  }, []);

  async function handleSave() {
    if (!imageSrc || !croppedAreaPixels || saving) return;

    setSaving(true);
    setError("");

    try {
      const file = await createCroppedFile(imageSrc, croppedAreaPixels);
      await onSave(file);
      onSaved();
    } catch (saveError) {
      setError(
        saveError instanceof Error ? saveError.message : "Could not save the crop.",
      );
    } finally {
      setSaving(false);
    }
  }

  if (!open || !imageSrc) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Crop ${label}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !saving) onCancel();
      }}
    >
      <div className="max-h-[95vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl sm:p-6">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <h4 className="text-lg font-bold text-[#2B1D1A]">Crop image</h4>
            <p className="font-quicksand text-xs text-[#8A7A70]">
              {label} · Fixed 4:3 crop
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            disabled={saving}
            className="rounded-lg border border-[#E6DED2] px-3 py-1.5 text-sm font-semibold text-[#6E5C50] transition-colors hover:bg-[#FAF7F2] disabled:opacity-60"
          >
            Close
          </button>
        </div>

        <div className="relative h-[46vh] max-h-[420px] min-h-[220px] w-full overflow-hidden rounded-xl bg-[#2B1D1A]">
          <Cropper
            image={imageSrc}
            crop={crop}
            zoom={zoom}
            aspect={CROP_ASPECT}
            minZoom={1}
            maxZoom={4}
            cropShape="rect"
            showGrid
            objectFit="contain"
            restrictPosition={false}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={handleCropComplete}
            style={{ containerStyle: { background: "#ffffff" } }}
          />
        </div>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end">
          <div className="flex-1">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-sm font-medium text-[#2B1D1A]">Zoom</span>
              <span className="font-quicksand text-xs text-[#8A7A70]">
                {zoom.toFixed(1)}x
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={4}
              step={0.05}
              value={zoom}
              onChange={(event) => setZoom(Number(event.target.value))}
              disabled={saving}
              className="w-full accent-[#A64B42]"
              aria-label="Zoom"
            />
            <p className="mt-1 font-quicksand text-xs text-[#8A7A70]">
              Drag the image to position it inside the frame.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="h-[72px] w-[96px] overflow-hidden rounded-lg border border-[#E6DED2] bg-[#FAF7F2]">
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Final crop preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-[10px] text-[#8A7A70]">
                  Preview
                </div>
              )}
            </div>
            <div className="font-quicksand text-xs text-[#8A7A70]">
              <p className="font-semibold text-[#2B1D1A]">Preview</p>
              <p>
                4:3 · {OUTPUT_WIDTH}×{OUTPUT_HEIGHT}
              </p>
            </div>
          </div>
        </div>

        {error && (
          <p className="mt-3 text-sm font-semibold text-red-600" role="alert">
            {error}
          </p>
        )}

        <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            disabled={saving}
            className="rounded-xl border border-[#D4C7A9] bg-white px-6 py-3 font-bold text-[#2B1D1A] disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => void handleSave()}
            disabled={saving || !croppedAreaPixels}
            className="rounded-xl bg-[#A64B42] px-6 py-3 font-bold text-white disabled:opacity-60"
          >
            {saving
              ? progress > 0
                ? `Uploading... ${progress}%`
                : "Preparing crop..."
              : "Save Crop & Upload"}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}