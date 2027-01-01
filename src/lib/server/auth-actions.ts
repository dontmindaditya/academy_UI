/**
 * TEMPORARY ADAPTER STUB
 * Replace this file with the real backend implementation from your backend repository.
 */
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { DEV_SESSION_COOKIE } from "@/lib/auth";

export async function logout(): Promise<never> {
  const cookieStore = await cookies();
  cookieStore.delete(DEV_SESSION_COOKIE);
  redirect("/login");
}
