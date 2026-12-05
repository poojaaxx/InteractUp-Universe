"use server";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { safeDestination } from "@/lib/security/redirect";

export type AuthResult = { message: string; ok?: boolean; destination?: string };
const credentials = z.object({ email: z.email().max(254), password: z.string().min(12).max(128) });
function siteUrl() { const raw = process.env.SITE_URL || "http://127.0.0.1:3000"; const url = new URL(raw); if (url.protocol !== "https:" && !["127.0.0.1", "localhost"].includes(url.hostname)) throw new Error("Invalid site configuration"); return url.origin; }
export async function authenticate(previous: AuthResult, form: FormData): Promise<AuthResult> {
  const mode = form.get("mode"), next = safeDestination(form.get("next"));
  const email = z.email().max(254).safeParse(form.get("email"));
  const password = z.string().min(12).max(128).safeParse(form.get("password"));
  if (mode !== "reset" && !email.success || mode !== "forgot" && !password.success) return { message: "Check your email and password. Passwords need 12-128 characters." };
  if (!["sign-in", "sign-up", "forgot", "reset"].includes(String(mode))) return { message: "Invalid authentication action." };
  let destination: string | null = null;
  try {
    const client = await createSupabaseServerClient();
    if (!client) return { message: "Account services are not configured. Continue exploring as a guest; your local progress remains available." };
    if (mode === "forgot") {
      await client.auth.resetPasswordForEmail(email.data!, { redirectTo: `${siteUrl()}/auth/callback?next=/reset-password` });
      return { ok: true, message: "If this address can receive a recovery message, check its inbox. Delivery is not confirmed here." };
    }
    if (mode === "reset") {
      const { data, error } = await client.auth.getUser();
      if (error || !data.user) return { message: "This session is missing or expired. Request a new recovery link." };
      const update = await client.auth.updateUser({ password: password.data! });
      if (update.error) return { message: "The password could not be updated. Request a fresh link or try again." };
      // Other-device session revocation must be tested against the real project.
      await client.auth.signOut({ scope: "global" }); destination = "/sign-in?updated=1";
    } else {
      const input = credentials.safeParse({ email: email.data, password: password.data });
      if (!input.success) return { message: "Check your email and password." };
      if (mode === "sign-up") {
        if (form.get("acknowledged") !== "on") return { message: "Acknowledge this competition prototype before creating an account." };
        await client.auth.signUp({ ...input.data, options: { emailRedirectTo: `${siteUrl()}/auth/callback?next=${encodeURIComponent(next)}` } });
        return { ok: true, message: "If account creation is available for this address, follow the verification instructions in your inbox. Otherwise try signing in. No delivery is confirmed here." };
      }
      const { data, error } = await client.auth.signInWithPassword(input.data);
      if (error || !data.user) return { message: "Unable to sign in. Check your details, verification status or try again later." };
      destination = next;
    }
  } catch { return { message: "Authentication is unavailable. Try again later; no successful change is confirmed." }; }
  if (destination) return {ok:true,destination,message:"Authentication completed. Continuing securely."};
  return { message: "No action completed." };
}
