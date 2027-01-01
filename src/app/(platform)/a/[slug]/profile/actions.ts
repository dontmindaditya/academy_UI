"use server";

import { revalidatePath } from "next/cache";

import { requireAcademy } from "@/lib/auth";
import { updateStudentName } from "@/lib/account";
import type { ActionResult } from "@/types/action-result";

export async function updateStaffProfile(
  slug: string,
  _previous: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const { user } = await requireAcademy(slug, "overview");

  const rawName = formData.get("name");
  const name = typeof rawName === "string" ? rawName.trim() : "";

  if (!name) {
    return { error: "Enter your full name." };
  }

  if (name.length > 80) {
    return { error: "Full name must be 80 characters or fewer." };
  }

  // Never allow modifying role, permissions, or academy membership here.
  const result = await updateStudentName(user.id, name);

  if (result && "error" in result && typeof result.error === "string") {
    return { error: result.error };
  }

  revalidatePath(`/a/${encodeURIComponent(slug)}`, "layout");
  revalidatePath(`/a/${encodeURIComponent(slug)}/profile`);

  return { ok: "Profile updated." };
}
