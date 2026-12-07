"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAdminAction } from "@/lib/auth";
import {
  parseIntOrDefault,
  parseOptionalInt,
  sanitizeHttpUrl,
} from "@/lib/validation";

export async function createBook(formData: FormData) {
  await requireAdminAction();

  const title = (formData.get("title") as string)?.trim();
  const author = (formData.get("author") as string)?.trim();
  const status = (formData.get("status") as string) || "Want to Read";
  const rating = parseOptionalInt(formData.get("rating"));
  const coverUrl = sanitizeHttpUrl(formData.get("coverUrl"));
  const sortOrder = parseIntOrDefault(formData.get("sortOrder"), 0);

  if (!title || !author) throw new Error("Title and Author are required");

  await prisma.book.create({
    data: {
      title,
      author,
      status,
      rating,
      coverUrl,
      sortOrder,
    },
  });

  revalidatePath("/books");
  revalidatePath("/beyond");
  revalidatePath("/haunted");
  revalidatePath("/haunted/books");
}

export async function updateBook(id: string, formData: FormData) {
  await requireAdminAction();

  const title = (formData.get("title") as string)?.trim();
  const author = (formData.get("author") as string)?.trim();
  const status = (formData.get("status") as string) || "Want to Read";
  const rating = parseOptionalInt(formData.get("rating"));
  const coverUrl = sanitizeHttpUrl(formData.get("coverUrl"));
  const sortOrder = parseIntOrDefault(formData.get("sortOrder"), 0);

  if (!title || !author) throw new Error("Title and Author are required");

  await prisma.book.update({
    where: { id },
    data: {
      title,
      author,
      status,
      rating,
      coverUrl,
      sortOrder,
    },
  });

  revalidatePath("/books");
  revalidatePath("/beyond");
  revalidatePath("/haunted");
  revalidatePath("/haunted/books");
}

export async function deleteBook(id: string) {
  await requireAdminAction();

  await prisma.book.delete({
    where: { id },
  });

  revalidatePath("/books");
  revalidatePath("/beyond");
  revalidatePath("/haunted");
  revalidatePath("/haunted/books");
}
