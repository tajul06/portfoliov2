"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAdminAction } from "@/lib/auth";
import { sanitizeHttpUrl } from "@/lib/validation";

export async function updateProfile(formData: FormData) {
  await requireAdminAction();

  const name = (formData.get("name") as string)?.trim();
  const headline = (formData.get("headline") as string)?.trim();
  const bio = (formData.get("bio") as string)?.trim();
  const email = (formData.get("email") as string)?.trim();
  const photoUrl = sanitizeHttpUrl(formData.get("photoUrl"));
  const githubUrl = sanitizeHttpUrl(formData.get("githubUrl"), false);
  const linkedinUrl = sanitizeHttpUrl(formData.get("linkedinUrl"), false);
  const discordUrl = sanitizeHttpUrl(formData.get("discordUrl"), false);
  const facebookUrl = sanitizeHttpUrl(formData.get("facebookUrl"), false);
  const resumeUrl = sanitizeHttpUrl(formData.get("resumeUrl"));
  const location = (formData.get("location") as string)?.trim() || null;
  const phone = (formData.get("phone") as string)?.trim() || null;

  if (!name || !headline || !bio || !email) {
    throw new Error("Name, headline, bio, and email are required");
  }

  const existingProfile = await prisma.profile.findFirst();

  if (existingProfile) {
    await prisma.profile.update({
      where: { id: existingProfile.id },
      data: {
        name,
        headline,
        bio,
        email,
        photoUrl,
        githubUrl,
        linkedinUrl,
        discordUrl,
        facebookUrl,
        resumeUrl,
        location,
        phone,
      },
    });
  } else {
    await prisma.profile.create({
      data: {
        name,
        headline,
        bio,
        email,
        photoUrl,
        githubUrl,
        linkedinUrl,
        discordUrl,
        facebookUrl,
        resumeUrl,
        location,
        phone,
      },
    });
  }

  revalidatePath("/");
  revalidatePath("/contact");
  revalidatePath("/resume");
  revalidatePath("/projects");
  revalidatePath("/experience");
  revalidatePath("/skills");
  revalidatePath("/beyond");
  revalidatePath("/anime");
  revalidatePath("/books");
  revalidatePath("/hobbies");
  revalidatePath("/notebook");
  revalidatePath("/photos");
  revalidatePath("/haunted");
  revalidatePath("/haunted/profile");
}
