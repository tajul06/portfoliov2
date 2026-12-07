"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAdminAction } from "@/lib/auth";
import { parseIntOrDefault } from "@/lib/validation";

export async function createHobby(formData: FormData) {
  await requireAdminAction();

  const name = (formData.get("name") as string)?.trim();
  const icon = (formData.get("icon") as string) || "🎯";
  const sortOrder = parseIntOrDefault(formData.get("sortOrder"), 0);

  if (!name) throw new Error("Name is required");

  await prisma.hobby.create({
    data: {
      name,
      icon,
      sortOrder,
    },
  });

  revalidatePath("/hobbies");
  revalidatePath("/beyond");
  revalidatePath("/haunted");
  revalidatePath("/haunted/hobbies");
}

export async function updateHobby(id: string, formData: FormData) {
  await requireAdminAction();

  const name = (formData.get("name") as string)?.trim();
  const icon = (formData.get("icon") as string) || "🎯";
  const sortOrder = parseIntOrDefault(formData.get("sortOrder"), 0);

  if (!name) throw new Error("Name is required");

  await prisma.hobby.update({
    where: { id },
    data: {
      name,
      icon,
      sortOrder,
    },
  });

  revalidatePath("/hobbies");
  revalidatePath("/beyond");
  revalidatePath("/haunted");
  revalidatePath("/haunted/hobbies");
}

export async function deleteHobby(id: string) {
  await requireAdminAction();

  await prisma.hobby.delete({ where: { id } });
  revalidatePath("/hobbies");
  revalidatePath("/beyond");
  revalidatePath("/haunted");
  revalidatePath("/haunted/hobbies");
}
