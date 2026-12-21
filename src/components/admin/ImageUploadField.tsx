import React, { useState, useEffect, useRef } from "react";
import {
  Upload,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Loader2,
  X,
  Image as ImageIcon,
} from "lucide-react";
import { cn } from "../../lib/utils";

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/svg+xml",
  "image/gif",
];

const VARIANT_CONFIG = {
  cover: {
    minWidth: 800,
    ratioClass: "aspect-[16/10]",
    imgClass: "object-cover",
    hint: "Recommended ≥ 800px wide (16:10 landscape)",
  },
  avatar: {
    minWidth: 300,
    ratioClass: "aspect-square max-w-[180px]",
    imgClass: "object-cover",
    hint: "Recommended ≥ 300×300px (square portrait)",
  },
  logo: {
    minWidth: 120,
    ratioClass: "h-28",
    imgClass: "object-contain p-3",
    hint: "Recommended PNG/SVG with transparent background",
  },
} as const;

type VerifyStatus = "idle" | "checking" | "valid" | "warning" | "error";

interface VerifyState {
  status: VerifyStatus;
  message: string;
  width?: number;
  height?: number;
  sizeLabel?: string;
  format?: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatLabel(mime: string): string {
  if (mime === "image/svg+xml") return "SVG";
  return mime.replace("image/", "").toUpperCase();
}

export interface ImageUploadFieldProps {
  label: string;
  value: File | null;
  existingUrl?: string;
  variant?: "cover" | "avatar" | "logo";
  maxSizeMb?: number;
  required?: boolean;
  onChange: (file: File | null, previewUrl: string, isValid: boolean) => void;
}

export function ImageUploadField({
  label,
  value,
  existingUrl,
  variant = "cover",
  maxSizeMb = 5,
  required = false,
  onChange,
}: ImageUploadFieldProps) {
  const config = VARIANT_CONFIG[variant];
  const inputRef = useRef<HTMLInputElement>(null);
  const objectUrlRef = useRef<string>("");
  const [dragging, setDragging] = useState(false);
  const [localPreview, setLocalPreview] = useState("");
  const [verify, setVerify] = useState<VerifyState>({
    status: "idle",
    message: "",
  });

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  // Reset UI cleanly when parent clears file (e.g. after submit)
  useEffect(() => {
    if (!value) {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
        objectUrlRef.current = "";
      }
      setLocalPreview("");
      if (!existingUrl) {
        setVerify({ status: "idle", message: "" });
      }
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  }, [value, existingUrl]);

  const validateFile = (file: File) => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = "";
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      setLocalPreview("");
      setVerify({
        status: "error",
        message: `Unsupported format (${file.type || "unknown"}). Use JPG, PNG, WebP, GIF, or SVG.`,
      });
      onChange(null, "", false);
      return;
    }

    const maxBytes = maxSizeMb * 1024 * 1024;
    if (file.size > maxBytes) {
      setLocalPreview("");
      setVerify({
        status: "error",
        message: `File is ${formatBytes(file.size)}, exceeding the ${maxSizeMb} MB limit.`,
      });
      onChange(null, "", false);
      return;
    }

    setVerify({ status: "checking", message: "Verifying image integrity…" });
    const url = URL.createObjectURL(file);
    objectUrlRef.current = url;

    const img = new Image();
    img.onload = () => {
      const width = img.naturalWidth;
      const height = img.naturalHeight;
      const sizeLabel = formatBytes(file.size);
      const format = formatLabel(file.type);
      setLocalPreview(url);

      if (file.type !== "image/svg+xml" && width < config.minWidth) {
        setVerify({
          status: "warning",
          width,
          height,
          sizeLabel,
          format,
          message: `Verified (low resolution: ${width}×${height} px · ${sizeLabel} · ${format} — recommended ≥ ${config.minWidth}px wide)`,
        });
      } else {
        const dims =
          width > 0 && height > 0 ? `${width}×${height} px · ` : "";
        setVerify({
          status: "valid",
          width,
          height,
          sizeLabel,
          format,
          message: `Verified · ${dims}${sizeLabel} · ${format} — Ready to upload`,
        });
      }
      onChange(file, url, true);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      objectUrlRef.current = "";
      setLocalPreview("");
      setVerify({
        status: "error",
        message: "This file could not be decoded as a valid image. Please pick another file.",
      });
      onChange(null, "", false);
    };
    img.src = url;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) validateFile(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) validateFile(file);
  };

  const handleClear = () => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = "";
    }
    setLocalPreview("");
    setVerify({ status: "idle", message: "" });
    if (inputRef.current) inputRef.current.value = "";
    onChange(null, "", !required || Boolean(existingUrl));
  };

  const displayedSrc = localPreview || existingUrl || "";

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <label className="text-sm font-medium text-ink-900">
          {label} {required && <span className="text-brand-crimson">*</span>}
        </label>
        <span className="text-[11px] text-ink-500">{config.hint}</span>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "rounded-2xl border border-dashed p-4 transition-colors",
          dragging
            ? "border-brand-crimson bg-brand-crimson-soft/60"
            : verify.status === "error"
              ? "border-red-300 bg-red-50/40"
              : verify.status === "valid"
                ? "border-emerald-300 bg-emerald-50/30"
                : verify.status === "warning"
                  ? "border-amber-300 bg-amber-50/30"
                  : "border-slate-300 bg-surface-neutral/50 hover:border-slate-400"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={ALLOWED_TYPES.join(",")}
          onChange={handleInputChange}
          className="sr-only"
        />

        {displayedSrc ? (
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div
              className={cn(
                "w-full sm:w-44 rounded-xl overflow-hidden bg-white border border-slate-200 shrink-0",
                config.ratioClass
              )}
            >
              <img
                src={displayedSrc}
                alt={label}
                className={cn("w-full h-full", config.imgClass)}
              />
            </div>

            <div className="flex-1 space-y-2.5 min-w-0">
              <div className="text-xs text-ink-700 truncate">
                {value ? value.name : "Current uploaded image"}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-ink-900 hover:bg-brand-crimson text-white text-xs font-medium transition-colors cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Change Image
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-white border border-slate-300 hover:border-ink-900 text-ink-700 text-xs font-medium transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  Remove
                </button>
              </div>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="w-full py-5 flex flex-col items-center justify-center gap-2 text-center cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-brand-crimson">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div className="text-sm font-medium text-ink-900">
              Click to choose or drag an image here
            </div>
            <div className="text-xs text-ink-500">
              JPG, PNG, WebP, GIF, or SVG · Max {maxSizeMb} MB
            </div>
          </button>
        )}
      </div>

      {/* Verification Status Bar */}
      {verify.status !== "idle" && (
        <div
          role={verify.status === "error" ? "alert" : "status"}
          className={cn(
            "rounded-xl border px-3.5 py-2.5 text-xs flex items-start gap-2 font-medium",
            verify.status === "checking" &&
              "bg-slate-50 border-slate-200 text-ink-700",
            verify.status === "valid" &&
              "bg-emerald-50 border-emerald-200 text-emerald-800",
            verify.status === "warning" &&
              "bg-amber-50 border-amber-200 text-amber-800",
            verify.status === "error" &&
              "bg-red-50 border-red-200 text-red-700"
          )}
        >
          {verify.status === "checking" && (
            <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0 mt-0.5" />
          )}
          {verify.status === "valid" && (
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          )}
          {verify.status === "warning" && (
            <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          )}
          {verify.status === "error" && (
            <XCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          )}
          <span>{verify.message}</span>
        </div>
      )}
    </div>
  );
}

export function ImageUrlVerifier({ url }: { url: string }) {
  const [state, setState] = useState<VerifyState>({
    status: "idle",
    message: "",
  });

  useEffect(() => {
    const trimmed = url.trim();
    if (!trimmed) {
      setState({ status: "idle", message: "" });
      return;
    }

    setState({ status: "checking", message: "Checking image URL…" });
    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (cancelled) return;
      const dims =
        img.naturalWidth > 0 && img.naturalHeight > 0
          ? ` · ${img.naturalWidth}×${img.naturalHeight} px`
          : "";
      setState({
        status: "valid",
        message: `Verified URL${dims}`,
      });
    };
    img.onerror = () => {
      if (cancelled) return;
      setState({
        status: "error",
        message: "URL failed to load as an image. Double-check the address.",
      });
    };
    img.src = trimmed;
    return () => {
      cancelled = true;
    };
  }, [url]);

  if (state.status === "idle") return null;

  return (
    <div
      className={cn(
        "mt-1.5 flex items-center gap-1.5 text-[11px] font-medium",
        state.status === "checking" && "text-ink-500",
        state.status === "valid" && "text-emerald-700",
        state.status === "error" && "text-red-600"
      )}
    >
      {state.status === "checking" && (
        <Loader2 className="w-3 h-3 animate-spin" />
      )}
      {state.status === "valid" && <CheckCircle2 className="w-3 h-3" />}
      {state.status === "error" && <XCircle className="w-3 h-3" />}
      <span>{state.message}</span>
    </div>
  );
}
