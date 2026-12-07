"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAdminAction } from "@/lib/auth";
import { parseIntOrDefault } from "@/lib/validation";

export async function createSkill(formData: FormData) {
  await requireAdminAction();

  const name = (formData.get("name") as string)?.trim();
  const group = (formData.get("group") as string)?.trim();
  const sortOrder = parseIntOrDefault(formData.get("sortOrder"), 0);

  if (!name || !group) throw new Error("Name and group are required");

  await prisma.skill.create({
    data: { name, group, sortOrder },
  });

  revalidatePath("/");
  revalidatePath("/skills");
  revalidatePath("/haunted/skills");
}

export async function deleteSkill(id: string) {
  await requireAdminAction();

  await prisma.skill.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/skills");
  revalidatePath("/haunted/skills");
}