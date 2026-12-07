"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireAdminAction } from "@/lib/auth";
import { sanitizeHttpUrl } from "@/lib/validation";

export async function createPhoto(formData: FormData) {
  await requireAdminAction();

  const title = (formData.get("title") as string)?.trim();
  const description = (formData.get("description") as string)?.trim() || null;
  const imageUrl = sanitizeHttpUrl(formData.get("imageUrl"));
  const caption = (formData.get("caption") as string)?.trim() || null;

  if (!title || !imageUrl) {
    throw new Error("Title and image URL are required");
  }

  await prisma.photoAlbum.create({
    data: { title, description, imageUrl, caption },
  });

  revalidatePath("/photos");
  revalidatePath("/beyond");
  revalidatePath("/haunted/photos");
  redirect("/haunted/photos");
}

export async function deletePhoto(id: string) {
  await requireAdminAction();

  await prisma.photoAlbum.delete({ where: { id } });
  revalidatePath("/photos");
  revalidatePath("/beyond");
  revalidatePath("/haunted/photos");
}
