"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAdminAction } from "@/lib/auth";
import { parseIntOrDefault, parseOptionalDate } from "@/lib/validation";

export async function createExperience(formData: FormData) {
  await requireAdminAction();

  const role = (formData.get("role") as string)?.trim();
  const company = (formData.get("company") as string)?.trim();
  const startDate = parseOptionalDate(formData.get("startDate"));
  const endDate = parseOptionalDate(formData.get("endDate"));
  const bulletsRaw = (formData.get("bullets") as string) || "";
  const sortOrder = parseIntOrDefault(formData.get("sortOrder"), 0);
  const visible = formData.get("visible") === "on";

  const bullets = bulletsRaw
    .split("\n")
    .map((b) => b.trim())
    .filter(Boolean);

  if (!role || !company) throw new Error("Role and company are required");

  await prisma.experience.create({
    data: {
      role,
      company,
      startDate,
      endDate,
      bullets,
      sortOrder,
      visible,
    },
  });

  revalidatePath("/");
  revalidatePath("/experience");
  revalidatePath("/resume");
  revalidatePath("/haunted/experience");
}

export async function updateExperience(id: string, formData: FormData) {
  await requireAdminAction();

  const role = (formData.get("role") as string)?.trim();
  const company = (formData.get("company") as string)?.trim();
  const startDate = parseOptionalDate(formData.get("startDate"));
  const endDate = parseOptionalDate(formData.get("endDate"));
  const bulletsRaw = (formData.get("bullets") as string) || "";
  const sortOrder = parseIntOrDefault(formData.get("sortOrder"), 0);
  const visible = formData.get("visible") === "on";

  const bullets = bulletsRaw
    .split("\n")
    .map((b) => b.trim())
    .filter(Boolean);

  if (!role || !company) throw new Error("Role and company are required");

  await prisma.experience.update({
    where: { id },
    data: {
      role,
      company,
      startDate,
      endDate,
      bullets,
      sortOrder,
      visible,
    },
  });

  revalidatePath("/");
  revalidatePath("/experience");
  revalidatePath("/resume");
  revalidatePath("/haunted/experience");
}

export async function deleteExperience(id: string) {
  await requireAdminAction();

  await prisma.experience.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/experience");
  revalidatePath("/resume");
  revalidatePath("/haunted/experience");
}

export async function createEducation(formData: FormData) {
  await requireAdminAction();

  const institution = (formData.get("institution") as string)?.trim();
  const degree = (formData.get("degree") as string)?.trim();
  const startDate = parseOptionalDate(formData.get("startDate"));
  const endDate = parseOptionalDate(formData.get("endDate"));
  const details = (formData.get("details") as string) || null;
  const sortOrder = parseIntOrDefault(formData.get("sortOrder"), 0);

  if (!institution || !degree) throw new Error("Institution and degree are required");

  await prisma.education.create({
    data: {
      institution,
      degree,
      startDate,
      endDate,
      details,
      sortOrder,
    },
  });

  revalidatePath("/");
  revalidatePath("/experience");
  revalidatePath("/resume");
  revalidatePath("/haunted/experience");
}

export async function updateEducation(id: string, formData: FormData) {
  await requireAdminAction();

  const institution = (formData.get("institution") as string)?.trim();
  const degree = (formData.get("degree") as string)?.trim();
  const startDate = parseOptionalDate(formData.get("startDate"));
  const endDate = parseOptionalDate(formData.get("endDate"));
  const details = (formData.get("details") as string) || null;
  const sortOrder = parseIntOrDefault(formData.get("sortOrder"), 0);

  if (!institution || !degree) throw new Error("Institution and degree are required");

  await prisma.education.update({
    where: { id },
    data: {
      institution,
      degree,
      startDate,
      endDate,
      details,
      sortOrder,
    },
  });

  revalidatePath("/");
  revalidatePath("/experience");
  revalidatePath("/resume");
  revalidatePath("/haunted/experience");
}

export async function deleteEducation(id: string) {
  await requireAdminAction();

  await prisma.education.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/experience");
  revalidatePath("/resume");
  revalidatePath("/haunted/experience");
}