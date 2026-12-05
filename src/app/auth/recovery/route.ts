import { siteOrigin } from "@/lib/security/site-origin";
import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

// A fixed recovery endpoint keeps the Auth allowlist free of query wildcards.
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const headers = { "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" };
  try {
    const client = await createSupabaseServerClient();
    if (client && code && code.length < 4096) {
      const { error } = await client.auth.exchangeCodeForSession(code);
      if (!error) return NextResponse.redirect(new URL("/reset-password", siteOrigin()), { headers });
    }
  } catch { /* Never include auth codes or provider errors in the response. */ }
  return NextResponse.redirect(new URL("/sign-in?link=expired", siteOrigin()), { headers });
}
