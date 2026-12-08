"use client";

import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export type UploadFolder = "avatars" | "anime" | "books" | "photos" | "projects";

export interface ImageUploadProps {
  name?: string;
  folder: UploadFolder;
  label: string;
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (url: string) => void;
  required?: boolean;
  previewClassName?: string;
  onUploadingChange?: (uploading: boolean) => void;
}

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;

export function ImageUpload({
  name,
  folder,
  label,
  value,
  defaultValue,
  onChange,
  required = false,
  previewClassName = "w-24 h-24",
  onUploadingChange,
}: ImageUploadProps) {
  const isControlled = value !== undefined;
  const [internalUrl, setInternalUrl] = useState<string>(defaultValue || "");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [urlInput, setUrlInput] = useState("");
  const [isUrlMode, setIsUrlMode] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const uploadIdRef = useRef(0);
  const isMountedRef = useRef(true);
  const supabase = createClient();

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      uploadIdRef.current += 1;
    };
  }, []);

  useEffect(() => {
    if (!isControlled) {
      setInternalUrl(defaultValue || "");
      setPreview(null);
      setError(null);
    }
  }, [defaultValue, isControlled]);

  const currentUrl = (isControlled ? value : internalUrl) || "";

  const setUrl = (nextUrl: string) => {
    if (!isControlled) {
      setInternalUrl(nextUrl);
    }
    onChange?.(nextUrl);
  };

  const setUploadingState = (next: boolean) => {
    setUploading(next);
    onUploadingChange?.(next);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select an image file (JPEG, PNG, WebP, GIF)");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setError("Image must be less than 5MB");
      e.target.value = "";
      return;
    }

    const thisUploadId = ++uploadIdRef.current;

    const reader = new FileReader();
    reader.onload = () => {
      if (isMountedRef.current && uploadIdRef.current === thisUploadId) {
        setPreview(reader.result as string);
      }
    };
    reader.readAsDataURL(file);

    setUploadingState(true);
    setError(null);

    try {
      const fileExt = file.name.split(".").pop()?.toLowerCase() || "png";
      const fileName = `${folder}-${Date.now()}.${fileExt}`;
      const filePath = `${folder}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("portfolio")
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: true,
        });

      if (uploadError) {
        throw new Error(uploadError.message);
      }

      const { data: urlData } = supabase.storage
        .from("portfolio")
        .getPublicUrl(filePath);

      if (!isMountedRef.current || uploadIdRef.current !== thisUploadId) {
        return;
      }

      if (urlData?.publicUrl) {
        setUrl(urlData.publicUrl);
        setPreview(null);
      }
    } catch (err: any) {
      if (!isMountedRef.current || uploadIdRef.current !== thisUploadId) {
        return;
      }
      setPreview(null);
      const baseMsg = err?.message || "Upload failed";
      const tip = "Tip: You can also switch to 'Paste URL' to paste any direct image link.";
      setError(baseMsg.includes("Paste URL") ? baseMsg : `${baseMsg}. ${tip}`);
    } finally {
      if (isMountedRef.current && uploadIdRef.current === thisUploadId) {
        setUploadingState(false);
      }
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleApplyUrl = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) return;

    let isValid = trimmed.startsWith("/");
    if (!isValid) {
      try {
        const parsed = new URL(trimmed);
        isValid = parsed.protocol === "http:" || parsed.protocol === "https:";
      } catch {
        isValid = false;
      }
    }

    if (!isValid) {
      setError("Please enter a valid http:// or https:// image URL");
      return;
    }

    setUrl(trimmed);
    setUrlInput("");
    setIsUrlMode(false);
    setError(null);
  };

  const handleRemove = () => {
    setUrl("");
    setPreview(null);
    setError(null);
  };

  const displayUrl = preview || currentUrl;

  return (
    <div className="space-y-3">
      {name && (
        <input type="hidden" name={name} value={currentUrl} required={required} />
      )}

      <div className="flex items-center justify-between gap-2">
        <label className="block text-sm font-medium">{label}</label>
        <div className="flex gap-1.5 text-xs shrink-0">
          <button
            type="button"
            onClick={() => setIsUrlMode(false)}
            className={`px-2 py-1 border ${
              !isUrlMode
                ? "bg-primary text-primary-foreground border-primary font-medium"
                : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            File Upload
          </button>
          <button
            type="button"
            onClick={() => setIsUrlMode(true)}
            className={`px-2 py-1 border ${
              isUrlMode
                ? "bg-primary text-primary-foreground border-primary font-medium"
                : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            Paste URL
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-start gap-4">
        <div className="shrink-0">
          {displayUrl ? (
            <div
              className={`relative ${previewClassName} border-2 border-primary bg-muted overflow-hidden`}
            >
              <img
                src={displayUrl}
                alt={`${label} preview`}
                className="w-full h-full object-cover"
                onError={() => setError("Could not load image from URL")}
              />
              {uploading && (
                <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-primary border-t-transparent animate-spin" />
                </div>
              )}
            </div>
          ) : (
            <div
              className={`${previewClassName} bg-muted border-2 border-dashed border-border flex items-center justify-center text-center p-2`}
            >
              <span className="text-xs text-muted-foreground font-mono">
                No Image
              </span>
            </div>
          )}
        </div>

        <div className="flex-1 space-y-2 w-full">
          {!isUrlMode ? (
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="px-3 py-1.5 bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 disabled:opacity-50"
                >
                  {uploading
                    ? "Uploading to Supabase..."
                    : currentUrl
                      ? "Change Image"
                      : "Upload Image"}
                </button>
                {displayUrl && (
                  <button
                    type="button"
                    onClick={handleRemove}
                    disabled={uploading}
                    className="px-3 py-1.5 border border-red-500/40 text-red-600 text-xs hover:bg-red-500/10 disabled:opacity-50"
                  >
                    Remove
                  </button>
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-1.5">
                Uploads directly to Supabase Storage (max 5MB).
              </p>
            </div>
          ) : (
            <div className="space-y-1.5">
              <div className="flex gap-2">
                <input
                  type="url"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleApplyUrl();
                    }
                  }}
                  placeholder="https://..."
                  className="flex-1 px-3 py-1.5 border border-border bg-background focus:border-primary outline-none text-sm"
                />
                <button
                  type="button"
                  onClick={handleApplyUrl}
                  className="px-3 py-1.5 bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90"
                >
                  Apply
                </button>
              </div>
              <p className="text-xs text-muted-foreground">
                Paste any publicly accessible image link as a fallback.
              </p>
            </div>
          )}

          {error && (
            <p className="text-xs text-red-600 border border-red-500/30 bg-red-500/10 p-2">
              {error}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
