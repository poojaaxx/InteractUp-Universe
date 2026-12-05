import { accountPreferences, accountSnapshot, writeAccountPreferences } from "@/features/account/channel";
import { recordPreferenceChoices } from "@/features/growth/store";
import { isGoal, type GoalId } from "@/features/home/goals";
import { isAudience, isInitiative, type InitiativeId, type AudiencePreference } from "./content";

export type Preferences = { goal: GoalId; audience: AudiencePreference; filter: GoalId | "all"; initiative: InitiativeId | null };
export const defaultPreferences: Preferences = { goal: "confidence", audience: "all", filter: "all", initiative: null };
const key = "interactup.preferences.v1";
const event = "interactup:preferences";
let memory: Partial<Preferences> = {};
let storageAvailable = true;

function stored(): Partial<Preferences> {
  if(accountSnapshot().mode==="account")return accountPreferences()||defaultPreferences;
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(key) || "{}");
    if (!raw || typeof raw !== "object") return memory;
    const value = raw as Record<string, unknown>;
    return { ...validate(value), ...memory };
  } catch { return memory; }
}

function validate(value: Record<string, unknown>): Preferences {
  return { goal: typeof value.goal === "string" && isGoal(value.goal) ? value.goal : "confidence", audience: isAudience(value.audience) ? value.audience : "all", filter: typeof value.filter === "string" && isGoal(value.filter) ? value.filter : "all", initiative: isInitiative(value.initiative) ? value.initiative : null };
}
export function readPreferences(): Preferences {
  const url = new URLSearchParams(window.location.search);
  // A journey URL is a complete shared snapshot. Missing/invalid fields use defaults,
  // never another visitor's stored filters. With no journey URL, resume local choices.
  if (["goal", "audience", "filter", "initiative"].some(key => url.has(key))) {
    return validate(Object.fromEntries(url));
  }
  return { ...defaultPreferences, ...stored() };
}

export function persistPreferences(input: Preferences, explicitAccountWrite = false) {
  if(accountSnapshot().mode==="account"){if(explicitAccountWrite)writeAccountPreferences(input);return;}
  const value = { goal: input.goal, audience: input.audience, filter: input.filter, initiative: input.initiative };
  memory = value;
  try { localStorage.setItem(key, JSON.stringify(value)); storageAvailable = true; }
  catch { storageAvailable = false; }
}

export function updatePreferences(patch: Partial<Preferences>) {
  recordPreferenceChoices(patch);
  const value = { ...readPreferences(), ...patch };
  persistPreferences(value, true);
  const url = new URL(window.location.href);
  url.searchParams.set("goal", value.goal);
  url.searchParams.set("audience", value.audience);
  url.searchParams.set("filter", value.filter);
  url.searchParams.set("initiative", value.initiative || "none");
  window.history.pushState(window.history.state, "", url);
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
  if(accountSnapshot().mode==="account"){writeAccountPreferences(defaultPreferences);const url=new URL(location.href);for(const field of ["goal","audience","filter","initiative"])url.searchParams.delete(field);history.replaceState(history.state,"",url);return;}
  memory = {};
  try { localStorage.removeItem(key); } catch { storageAvailable = false; }
  const url = new URL(window.location.href);
  for (const field of ["goal", "audience", "filter", "initiative"]) url.searchParams.delete(field);
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(event));
}
