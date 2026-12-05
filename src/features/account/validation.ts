import { z } from "zod";

// Versioned catalogue IDs only; descriptions remain in discovery/content.ts.
export const initiativeIds = ["fluency", "connect", "nutrients", "launchpad", "immersion"] as const;
export const goalIds = ["confidence", "connections", "ideas"] as const;
export const audienceIds = ["all", "students", "professionals", "institutions", "companies", "participants", "founders"] as const;
const id = z.string().min(1).max(100).regex(/^[a-zA-Z0-9:_-]+$/);
const date = z.iso.datetime({ offset: true });
const goal = z.enum(goalIds), audience = z.enum(audienceIds), initiative = z.enum(initiativeIds);
export const preferencesSchema = z.strictObject({ goal, audience, filter: z.enum(["all", ...goalIds]), initiative: initiative.nullable() });
export const contextSchema = preferencesSchema.extend({ q: z.string().max(80).regex(/^[^\u0000-\u001f\u007f]*$/), type: z.enum(["all", "speaking", "exchange", "enterprise", "institutional"]), view: z.enum(["auto", "directory", "immersive"]), interests: z.array(goal).max(3) });
export const eventSchema = z.strictObject({ id, kind: z.enum(["direction", "audience", "review", "practice", "legacy-practice", "reflection", "save", "plan-step"]), at: date.nullable(), goal: goal.optional(), audience: audience.optional(), initiative: initiative.optional(), reference: id.optional() });
export const reflectionSchema = z.strictObject({ id, text: z.string().trim().min(1).max(1000), createdAt: date, updatedAt: date, goal, audience });
export const planSchema = z.strictObject({ id, createdAt: date, context: contextSchema, initiative: initiative.nullable(), reports: z.strictObject({ understand: date.optional(), prepare: date.optional(), continue: date.optional() }) });
export const growthShape = z.strictObject({ version: z.literal(1), legacyImported: z.boolean(), events: z.array(eventSchema).max(500), saved: z.array(z.strictObject({ initiative, at: date })).max(5), reflections: z.array(reflectionSchema).max(20), plan: planSchema.nullable() });
export const growthSchema = growthShape.superRefine((data, ctx) => {
  const issue = (message: string) => ctx.addIssue({ code: "custom", message });
  for (const entries of [data.events.map(e => e.id), data.saved.map(e => e.initiative), data.reflections.map(e => e.id)]) if (new Set(entries).size !== entries.length) issue("Duplicate identifiers.");
  for (const e of data.events) {
    const expected = e.kind === "direction" ? `direction:${e.goal}` : e.kind === "audience" ? `audience:${e.audience}` : e.kind === "review" || e.kind === "save" ? `${e.kind}:${e.initiative}` : e.kind === "reflection" ? `reflection:${e.reference}` : e.kind === "plan-step" ? `report:${e.reference}` : e.kind === "legacy-practice" ? "practice:legacy" : e.id;
    if (e.id !== expected || (e.kind === "practice" && !/^practice:[0-9a-f-]{36}$/i.test(e.id)) || (e.kind === "audience" && e.audience === "all")) issue("Invalid event identity.");
    if ((e.kind === "direction" && !e.goal) || (e.kind === "audience" && !e.audience) || (["review", "save"].includes(e.kind) && !e.initiative) || (["reflection", "plan-step"].includes(e.kind) && !e.reference)) issue("Missing event context.");
    if ((e.at === null) !== (e.kind === "legacy-practice") || (e.at && Date.parse(e.at) > Date.now() + 300000)) issue("Invalid event date.");
    if(e.kind === "reflection" && !data.reflections.some(note=>note.id===e.reference)) issue("Reflection event has no retained note.");
    if(e.kind === "plan-step" && !/^[a-zA-Z0-9_-]+:(understand|prepare|continue)$/.test(e.reference || "")) issue("Unknown self-report step.");
  }
  for(const note of data.reflections) if(Date.parse(note.updatedAt)<Date.parse(note.createdAt)||Date.parse(note.updatedAt)>Date.now()+300000) issue("Invalid reflection dates.");
});
export const stateWriteSchema = z.strictObject({ accountId: z.uuid(), revision: z.number().int().nonnegative(), mutationId: z.uuid(), record: growthSchema, preferences: preferencesSchema });
export const importSchema = z.strictObject({ accountId: z.uuid(), revision: z.number().int().nonnegative(), mutationId: z.uuid(), record: growthSchema, includeReflections: z.boolean(), useLocalPlan: z.boolean(), useLocalPreferences: z.boolean(), preferences: preferencesSchema, consent: z.literal(true) });
export const requestShape = z.strictObject({ clientId: z.uuid(), kind: z.enum(["participation", "institution", "company"]), initiative: initiative.nullable(), name: z.string().trim().min(1).max(80), email: z.email().max(254), organization: z.string().trim().max(120), interest: z.enum(["participation", "peer-learning", "educational-collaboration", "community-conversation", "other"]), message: z.string().trim().max(1000), acknowledged: z.literal(true), website: z.literal("") });
export const requestSchema = requestShape.superRefine((v, ctx) => { if ((v.kind === "participation" && !v.initiative) || (v.kind !== "participation" && !v.organization)) ctx.addIssue({ code: "custom", message: "Choose an initiative or provide your organization." }); });
