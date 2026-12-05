import { type NextRequest } from "next/server";
import { accountRoute, databaseError, privateJson, readBody, requireAccount, sameOrigin } from "@/lib/security/http";
import { stateWriteSchema } from "@/features/account/validation";

export async function GET() { return accountRoute(async () => {
  const { client, user } = await requireAccount();
  const { data, error } = await client.rpc("read_account_state"); if (error) databaseError(error.code);
  return privateJson({ user: { id: user.id, email: user.email }, ...data });
}); }
export async function PUT(request: NextRequest) { return accountRoute(async () => {
  sameOrigin(request); const { client, user } = await requireAccount();
  const parsed = stateWriteSchema.safeParse(await readBody(request));
  if (!parsed.success) return privateJson({ error: "Invalid growth record. Check its identifiers, dates and limits; nothing was saved." }, 400);
  if(parsed.data.accountId!==user.id)return privateJson({error:"Account session changed. Sign in again before saving private work."},401);
  const { record, preferences, revision, mutationId } = parsed.data;
  const { data, error } = await client.rpc("write_account_state", { next_record: record, next_preferences: preferences, expected_revision: revision, mutation_id: mutationId });
  if (error) databaseError(error.code); return privateJson(data);
}); }
