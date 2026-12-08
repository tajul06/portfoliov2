"use client";

import { useState } from "react";
import { createPhoto } from "./actions";
import { ImageUpload } from "@/app/haunted/_components/image-upload";

export function PhotoForm() {
  const [imageUrl, setImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (uploading || !imageUrl.trim()) return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    setSubmitting(true);
    setSubmitError(null);

    try {
      await createPhoto(formData);
      form.reset();
      setImageUrl("");
    } catch (err: any) {
      if (typeof err?.digest === "string" && err.digest.startsWith("NEXT_REDIRECT")) {
        form.reset();
        setImageUrl("");
        throw err;
      }
      setSubmitError(err?.message || "Failed to add photo");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {submitError && (
        <p className="text-xs text-red-600 border border-red-500/30 bg-red-500/10 p-2">
          {submitError}
        </p>
      )}

      <div>
        <label className="block text-sm font-medium mb-1">Title *</label>
        <input
          name="title"
          required
          placeholder="Photo title"
          className="w-full px-3 py-2 border border-border bg-background focus:border-primary outline-none text-sm"
        />
      </div>

      <ImageUpload
        name="imageUrl"
        folder="photos"
        label="Photo *"
        value={imageUrl}
        onChange={setImageUrl}
        onUploadingChange={setUploading}
        required
        previewClassName="w-40 h-28"
      />

      <div>
        <label className="block text-sm font-medium mb-1">Caption</label>
        <input
          name="caption"
          placeholder="Photo caption"
          className="w-full px-3 py-2 border border-border bg-background focus:border-primary outline-none text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Description</label>
        <textarea
          name="description"
          rows={2}
          placeholder="Longer description"
          className="w-full px-3 py-2 border border-border bg-background focus:border-primary outline-none text-sm"
        />
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={uploading || submitting || !imageUrl.trim()}
          className="px-6 py-2 bg-primary text-primary-foreground font-medium hover:bg-primary/90 text-sm disabled:opacity-50"
        >
          {uploading ? "Uploading..." : submitting ? "Adding..." : "Add Photo"}
        </button>
      </div>
    </form>
  );
}
