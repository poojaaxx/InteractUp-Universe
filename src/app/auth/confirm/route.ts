import { siteOrigin } from "@/lib/security/site-origin";
import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
export async function GET(request: NextRequest) {
  const token_hash = request.nextUrl.searchParams.get("token_hash"), type = request.nextUrl.searchParams.get("type");
  try { const client = await createSupabaseServerClient(); if (client && token_hash && token_hash.length < 4096 && (type === "signup" || type === "recovery")) { const { error } = await client.auth.verifyOtp({ token_hash, type }); if (!error) return NextResponse.redirect(new URL(type === "recovery" ? "/reset-password" : "/account", siteOrigin()), { headers: { "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" } }); } } catch { /* Tokens/errors never enter response text. */ }
  return NextResponse.redirect(new URL("/sign-in?link=expired", siteOrigin()), { headers: { "Cache-Control":"private, no-store", "Referrer-Policy":"no-referrer" } });
}
