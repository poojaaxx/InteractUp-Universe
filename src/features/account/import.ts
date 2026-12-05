import type { GrowthRecord } from "@/features/growth/model";

// Existing account content wins collisions. No timestamp comparison can silently
// replace a reflection or plan. A plan replacement requires its own decision.
export function mergeLocalProgress(account: GrowthRecord, local: GrowthRecord, includeReflections: boolean, useLocalPlan: boolean): GrowthRecord {
  const reflections = includeReflections ? [...account.reflections, ...local.reflections.filter(note => !account.reflections.some(old => old.id === note.id))] : account.reflections;
  const allowedNotes = new Set(reflections.map(note => note.id));
  const incoming = local.events.filter(e => e.kind !== "reflection" || (includeReflections && allowedNotes.has(e.reference || "")));
  const events = [...account.events, ...incoming.filter(e => !account.events.some(old => old.id === e.id))];
  const saved = [...account.saved, ...local.saved.filter(item => !account.saved.some(old => old.initiative === item.initiative))];
  return { version: 1, legacyImported: account.legacyImported || local.legacyImported, events, saved, reflections, plan: useLocalPlan ? local.plan : account.plan };
}
