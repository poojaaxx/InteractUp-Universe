import type { NextRequest } from "next/server";
import { accountRoute, privateJson, requireAccount, sameOrigin } from "@/lib/security/http";
export async function POST(request: NextRequest) { return accountRoute(async () => { sameOrigin(request); const { client } = await requireAccount(); const { error } = await client.auth.signOut({ scope: "local" }); if (error) return privateJson({ error: "Sign-out was not confirmed. Try again." }, 503); return privateJson({ ok: true }); }); }
