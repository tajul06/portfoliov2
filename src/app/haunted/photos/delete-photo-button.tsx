"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { deletePhoto } from "./actions";

export function DeletePhotoButton({ id }: { id: string }) {
  const [deleting, setDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async (e: React.FormEvent) => {
    e.preventDefault();
    setDeleting(true);
    try {
      await deletePhoto(id);
      router.refresh();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <form onSubmit={handleDelete} className="mt-2">
      <button
        type="submit"
        disabled={deleting}
        className="text-xs border border-red-500/40 text-red-600 hover:bg-red-500/10 px-2 py-1 disabled:opacity-50"
      >
        {deleting ? "Deleting..." : "Delete"}
      </button>
    </form>
  );
}
