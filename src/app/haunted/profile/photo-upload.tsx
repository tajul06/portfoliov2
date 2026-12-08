"use client";

import { ImageUpload } from "@/app/haunted/_components/image-upload";

interface PhotoUploadProps {
  currentPhotoUrl: string | null;
  onUploadComplete: (url: string) => void;
  onUploadingChange?: (uploading: boolean) => void;
}

export function PhotoUpload({
  currentPhotoUrl,
  onUploadComplete,
  onUploadingChange,
}: PhotoUploadProps) {
  return (
    <ImageUpload
      folder="avatars"
      label="Profile Photo"
      value={currentPhotoUrl}
      onChange={onUploadComplete}
      onUploadingChange={onUploadingChange}
      previewClassName="w-28 h-28"
    />
  );
}
