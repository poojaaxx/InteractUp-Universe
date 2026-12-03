import { z } from "zod";

const supabaseConfigSchema = z.object({
  url: z.url(),
  publishableKey: z.string().trim().min(1),
});

export function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url && !publishableKey) return null;

  const result = supabaseConfigSchema.safeParse({ url, publishableKey });
  if (!result.success) {
    throw new Error(
      "Supabase configuration is incomplete or invalid. Set both public variables or leave both unset.",
    );
  }

  return result.data;
}
