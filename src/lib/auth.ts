import { redirect } from "next/navigation";
import { createClient } from "./supabase/server";

export async function getVerifiedAdminUser() {
  const supabase = createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  const allowedEmail =
    process.env.ADMIN_EMAIL || process.env.NEXT_PUBLIC_ADMIN_EMAIL;

  if (
    error ||
    !user ||
    !allowedEmail ||
    user.email?.toLowerCase() !== allowedEmail.toLowerCase()
  ) {
    return null;
  }

  const { data: aal } =
    await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  if (aal?.nextLevel === "aal2" && aal.currentLevel !== "aal2") {
    return null;
  }

  return user;
}

export async function requireAdminAction() {
  const user = await getVerifiedAdminUser();
  if (!user) {
    throw new Error("Unauthorized");
  }
  return user;
}

export async function getSession() {
  const supabase = createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  return session;
}

export async function requireAuth() {
  const user = await getVerifiedAdminUser();
  if (!user) {
    redirect("/haunted");
  }
  return user;
}

export async function signOut() {
  const supabase = createClient();
  await supabase.auth.signOut();
  redirect("/haunted");
}