import { isGoal, type GoalId } from "@/features/home/goals";
import { isAudience, type AudiencePreference } from "./content";

export type Preferences = { goal: GoalId; audience: AudiencePreference };
const key = "interactup.preferences.v1";
const event = "interactup:preferences";
let memory: Partial<Preferences> = {};
let storageAvailable = true;

function stored(): Partial<Preferences> {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(key) || "{}");
    if (!raw || typeof raw !== "object") return memory;
    const value = raw as Record<string, unknown>;
    return { goal: typeof value.goal === "string" && isGoal(value.goal) ? value.goal : undefined, audience: isAudience(value.audience) ? value.audience : undefined, ...memory };
  } catch { return memory; }
}

export function readPreferences(): Preferences {
  const url = new URLSearchParams(window.location.search), local = stored();
  const goal = url.get("goal"), audience = url.get("audience");
  return { goal: isGoal(goal) ? goal : local.goal || "confidence", audience: isAudience(audience) ? audience : local.audience || "all" };
}

export function persistPreferences(value: Preferences) {
  memory = value;
  try { localStorage.setItem(key, JSON.stringify(value)); storageAvailable = true; }
  catch { storageAvailable = false; }
}

export function updatePreferences(patch: Partial<Preferences>) {
  const value = { ...readPreferences(), ...patch };
  persistPreferences(value);
  const url = new URL(window.location.href);
  url.searchParams.set("goal", value.goal);
  url.searchParams.set("audience", value.audience);
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(event));
}

export function subscribePreferences(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener("storage", callback);
  window.addEventListener(event, callback);
  return () => { window.removeEventListener("popstate", callback); window.removeEventListener("storage", callback); window.removeEventListener(event, callback); };
}
export const getStorageAvailable = () => storageAvailable;

export function clearPreferences() {
  memory = {};
  try { localStorage.removeItem(key); } catch { storageAvailable = false; }
  const url = new URL(window.location.href);
  url.searchParams.delete("goal"); url.searchParams.delete("audience");
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(event));
}
