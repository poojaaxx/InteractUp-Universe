import { createSupabaseServerClient } from "@/lib/supabase/server";
import { accountRoute, databaseError, privateJson } from "@/lib/security/http";

// Guest session discovery is an ordinary state, not an HTTP authorization error.
// All private CRUD endpoints still require a validated authenticated owner.
export async function GET() {
  return accountRoute(async () => {
    const client = await createSupabaseServerClient();
    if (!client) return privateJson({ authenticated: false });
    const { data, error } = await client.auth.getUser();
    if (error && error.name!=="AuthSessionMissingError" && (!error.status || error.status >= 500)) return privateJson({ error: "Account connection unavailable. Try again later." }, 503);
    if (error || !data.user) return privateJson({ authenticated: false });
    const result = await client.rpc("read_account_state");
    if (result.error) databaseError(result.error.code);
    return privateJson({ authenticated: true, user: { id: data.user.id, email: data.user.email }, ...result.data });
  });
}
