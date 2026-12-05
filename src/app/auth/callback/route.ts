import { siteOrigin } from "@/lib/security/site-origin";
import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { safeDestination } from "@/lib/security/redirect";
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code"), next = safeDestination(request.nextUrl.searchParams.get("next"));
  try { const client = await createSupabaseServerClient(); if (client && code && code.length < 4096) { const { error } = await client.auth.exchangeCodeForSession(code); if (!error) return NextResponse.redirect(new URL(next, siteOrigin()), { headers: { "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" } }); } } catch { /* No raw auth error or token in the destination. */ }
  return NextResponse.redirect(new URL("/sign-in?link=expired", siteOrigin()), { headers: { "Cache-Control":"private, no-store", "Referrer-Policy":"no-referrer" } });
}
