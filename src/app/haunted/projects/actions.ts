"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAdminAction } from "@/lib/auth";
import { slugify } from "@/lib/constants";
import { parseIntOrDefault, sanitizeHttpUrl } from "@/lib/validation";

export async function createProject(formData: FormData) {
  await requireAdminAction();

  const name = (formData.get("name") as string)?.trim();
  const description = (formData.get("description") as string)?.trim();
  const architecture = (formData.get("architecture") as string) || null;
  const link = sanitizeHttpUrl(formData.get("link"), false);
  const repoUrl = sanitizeHttpUrl(formData.get("repoUrl"), false);
  const videoUrl = sanitizeHttpUrl(formData.get("videoUrl"));
  const imageUrl = sanitizeHttpUrl(formData.get("imageUrl"));
  const tagsRaw = (formData.get("tags") as string) || "";
  const sortOrder = parseIntOrDefault(formData.get("sortOrder"), 0);
  const visible = formData.get("visible") === "on";

  const tags = tagsRaw
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  if (!name || !description) {
    throw new Error("Name and description are required");
  }

  await prisma.project.create({
    data: {
      name,
      description,
      architecture,
      link,
      repoUrl,
      videoUrl,
      imageUrl,
      tags,
      sortOrder,
      visible,
    },
  });

  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath(`/projects/${slugify(name)}`);
  revalidatePath("/haunted");
  revalidatePath("/haunted/projects");
}

export async function updateProject(id: string, formData: FormData) {
  await requireAdminAction();

  const name = (formData.get("name") as string)?.trim();
  const description = (formData.get("description") as string)?.trim();
  const architecture = (formData.get("architecture") as string) || null;
  const link = sanitizeHttpUrl(formData.get("link"), false);
  const repoUrl = sanitizeHttpUrl(formData.get("repoUrl"), false);
  const videoUrl = sanitizeHttpUrl(formData.get("videoUrl"));
  const imageUrl = sanitizeHttpUrl(formData.get("imageUrl"));
  const tagsRaw = (formData.get("tags") as string) || "";
  const sortOrder = parseIntOrDefault(formData.get("sortOrder"), 0);
  const visible = formData.get("visible") === "on";

  const tags = tagsRaw
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  if (!name || !description) {
    throw new Error("Name and description are required");
  }

  await prisma.project.update({
    where: { id },
    data: {
      name,
      description,
      architecture,
      link,
      repoUrl,
      videoUrl,
      imageUrl,
      tags,
      sortOrder,
      visible,
    },
  });

  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath(`/projects/${id}`);
  revalidatePath(`/projects/${slugify(name)}`);
  revalidatePath("/haunted");
  revalidatePath("/haunted/projects");
}

export async function deleteProject(id: string) {
  await requireAdminAction();

  await prisma.project.delete({
    where: { id },
  });

  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/haunted");
  revalidatePath("/haunted/projects");
}
