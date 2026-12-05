import { defaultPreferences, type Preferences } from "@/features/discovery/preferences";
import { isAudience, isInitiative, programmeTypes } from "@/features/discovery/content";
import { isGoal } from "@/features/home/goals";

export type ConstellationState = Preferences & { q: string; type: "all" | (typeof programmeTypes)[number]["id"]; view: "auto" | "immersive" | "directory" };
export const defaults: ConstellationState = { ...defaultPreferences, q: "", type: "all", view: "auto" };
export const fields = ["goal", "audience", "filter", "initiative", "q", "type", "view"] as const;
export function parseQuery(params: URLSearchParams): ConstellationState {
  const one = (key: string) => params.getAll(key).length === 1 ? params.get(key) : null;
  const goal = one("goal"), filter = one("filter"), audience = one("audience"), initiative = one("initiative"), type = one("type"), view = one("view");
  return { goal: isGoal(goal) ? goal : defaults.goal, audience: isAudience(audience) ? audience : "all", filter: isGoal(filter) ? filter : "all", initiative: isInitiative(initiative) ? initiative : null, q: (one("q") || "").replace(/[\u0000-\u001f\u007f]/g, "").slice(0, 80), type: programmeTypes.some(item => item.id === type) ? type as ConstellationState["type"] : "all", view: view === "directory" || view === "immersive" ? view : "auto" };
}
export function constellationQuery(value: ConstellationState) {
  return new URLSearchParams({ goal: value.goal, audience: value.audience, filter: value.filter, initiative: value.initiative || "none", q: value.q, type: value.type, view: value.view });
}
