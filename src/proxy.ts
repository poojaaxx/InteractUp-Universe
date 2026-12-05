import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseConfig } from "@/lib/supabase/config";

export async function proxy(request: NextRequest) {
  const config = getSupabaseConfig();
  let response = NextResponse.next({ request });
  if (!config) return response;
  const client = createServerClient(config.url, config.publishableKey, { cookies: {
    getAll: () => request.cookies.getAll(),
    setAll: values => { for (const { name, value } of values) request.cookies.set(name, value); response = NextResponse.next({ request }); for (const { name, value, options } of values) response.cookies.set(name, value, options); },
  } });
  // Refresh here, validate again at every private operation. Never authorize
  // using getSession(), which only reads cookie state.
  try { await client.auth.getUser(); } catch { /* Private handlers fail closed. */ }
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}
export const config = { matcher: ["/account/:path*", "/api/account/:path*", "/reset-password", "/auth/:path*"] };
