"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAdminAction } from "@/lib/auth";
import {
  parseIntOrDefault,
  parseOptionalInt,
  sanitizeHttpUrl,
} from "@/lib/validation";

export async function createAnime(formData: FormData) {
  await requireAdminAction();

  const title = (formData.get("title") as string)?.trim();
  const status = (formData.get("status") as string) || "Plan to Watch";
  const rating = parseOptionalInt(formData.get("rating"));
  const coverUrl = sanitizeHttpUrl(formData.get("coverUrl"));
  const sortOrder = parseIntOrDefault(formData.get("sortOrder"), 0);

  if (!title) throw new Error("Title is required");

  await prisma.anime.create({
    data: {
      title,
      status,
      rating,
      coverUrl,
      sortOrder,
    },
  });

  revalidatePath("/anime");
  revalidatePath("/beyond");
  revalidatePath("/haunted");
  revalidatePath("/haunted/anime");
}

export async function updateAnimeStatus(id: string, status: string, rating?: number | null) {
  await requireAdminAction();

  await prisma.anime.update({
    where: { id },
    data: {
      status,
      ...(rating !== undefined ? { rating } : {}),
    },
  });

  revalidatePath("/anime");
  revalidatePath("/beyond");
  revalidatePath("/haunted");
  revalidatePath("/haunted/anime");
}

export async function updateAnime(id: string, formData: FormData) {
  await requireAdminAction();

  const title = (formData.get("title") as string)?.trim();
  const status = (formData.get("status") as string) || "Plan to Watch";
  const rating = parseOptionalInt(formData.get("rating"));
  const coverUrl = sanitizeHttpUrl(formData.get("coverUrl"));
  const sortOrder = parseIntOrDefault(formData.get("sortOrder"), 0);

  if (!title) throw new Error("Title is required");

  await prisma.anime.update({
    where: { id },
    data: {
      title,
      status,
      rating,
      coverUrl,
      sortOrder,
    },
  });

  revalidatePath("/anime");
  revalidatePath("/beyond");
  revalidatePath("/haunted");
  revalidatePath("/haunted/anime");
}

export async function deleteAnime(id: string) {
  await requireAdminAction();

  await prisma.anime.delete({
    where: { id },
  });

  revalidatePath("/anime");
  revalidatePath("/beyond");
  revalidatePath("/haunted");
  revalidatePath("/haunted/anime");
}
