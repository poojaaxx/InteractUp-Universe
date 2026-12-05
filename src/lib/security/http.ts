import "server-only";
import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export function privateJson(body: unknown, status = 200) { return NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store", "Vary": "Cookie", "X-Content-Type-Options": "nosniff" } }); }
export class AccountError extends Error { constructor(public status: number, message: string) { super(message); } }
export function sameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  let matches=false;
  try { const source=new URL(origin||"");matches=source.host===request.headers.get("host")&&source.protocol===request.nextUrl.protocol&&source.origin===origin; } catch { /* Missing/opaque origins fail closed. */ }
  // NextURL can normalize 127.0.0.1 to localhost inside Proxy. Compare the
  // browser origin to the actual Host, never an untrusted forwarded-host value.
  if (!matches || request.headers.get("sec-fetch-site") === "cross-site") throw new AccountError(403, "This action requires a request from this site.");
}
export async function readBody(request: NextRequest) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) throw new AccountError(415, "Use a JSON request.");
  // Read at most 256 KiB even when Content-Length is absent or untrusted.
  const reader = request.body?.getReader(); if (!reader) throw new AccountError(400, "Missing request.");
  let size = 0, text = ""; const decoder = new TextDecoder();
  try { for (;;) { const { done, value } = await reader.read(); if (done) break; size += value.length; if (size > 262144) { await reader.cancel(); throw new AccountError(413, "This record is too large."); } text += decoder.decode(value, { stream: true }); } return JSON.parse(text + decoder.decode()) as unknown; }
  catch (error) { if (error instanceof AccountError) throw error; throw new AccountError(400, "Invalid request."); }
}
export async function requireAccount() {
  const client = await createSupabaseServerClient();
  if (!client) throw new AccountError(503, "Account services are not configured. Guest exploration and local progress remain available.");
  const { data, error } = await client.auth.getUser();
  if (error || !data.user) throw new AccountError(401, "Sign in again to access your account. No changes were saved.");
  return { client, user: data.user };
}
export async function accountRoute(run: () => Promise<NextResponse>) {
  try { return await run(); } catch (error) { return error instanceof AccountError ? privateJson({ error: error.message }, error.status) : privateJson({ error: "Account service unavailable. No success has been confirmed. Try again when the connection is restored." }, 503); }
}
export function databaseError(code: string | undefined) {
  if (code === "40001") throw new AccountError(409, "Your account changed elsewhere. Keep your unsaved work, then load the latest account before trying again.");
  if (code === "P0001") throw new AccountError(429, "Request limit reached. Please wait before trying again.");
  throw new AccountError(503, "The database did not confirm this change. Check configuration or try again later.");
}
