import type { NextRequest } from "next/server";
import { accountRoute, databaseError, privateJson, readBody, requireAccount, sameOrigin } from "@/lib/security/http";
import { growthSchema, importSchema } from "@/features/account/validation";
import { mergeLocalProgress } from "@/features/account/import";

export async function POST(request: NextRequest) { return accountRoute(async () => {
  sameOrigin(request); const { client, user } = await requireAccount();
  const parsed = importSchema.safeParse(await readBody(request)); if (!parsed.success) return privateJson({ error: "Choose a valid local record and explicitly consent to import." }, 400);
  if(parsed.data.accountId!==user.id)return privateJson({error:"Account session changed. Sign in again before saving private work."},401);
  const { data: current, error: readError } = await client.rpc("read_account_state"); if (readError) databaseError(readError.code);
  const input = parsed.data;
  if (current.revision !== input.revision) return privateJson({ error: "Account changed. Review the latest data before importing." }, 409);
  const merged = growthSchema.safeParse(mergeLocalProgress(current.record, input.record, input.includeReflections, input.useLocalPlan));
  if (!merged.success) return privateJson({ error: "The combined record exceeds limits or contains invalid activity. Existing account and local data were preserved." }, 400);
  const { data, error } = await client.rpc("write_account_state", { next_record: merged.data, next_preferences: input.useLocalPreferences ? input.preferences : current.preferences, expected_revision: input.revision, mutation_id: input.mutationId });
  if (error) databaseError(error.code); return privateJson(data);
}); }
