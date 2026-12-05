"use client";
import { recordPreferenceChoices } from "@/features/growth/store";
import { useSyncExternalStore } from "react";
import { persistPreferences, readPreferences, subscribePreferences } from "@/features/discovery/preferences";
import { fields, parseQuery, constellationQuery, type ConstellationState } from "./model";
export type { ConstellationState } from "./model";

const storageKey = "interactup.constellation.v1";
let visitExtras = { q: "", type: "all", view: "auto" };
export function readConstellationState(): ConstellationState {
  const params = new URLSearchParams(location.search);
  if (fields.some(field => params.has(field))) return parseQuery(params);
  let extras = visitExtras;
  try { extras = JSON.parse(localStorage.getItem(storageKey) || JSON.stringify(visitExtras)); } catch { /* Visit-only discovery remains functional. */ }
  const safe = parseQuery(new URLSearchParams(extras && typeof extras === "object" ? Object.entries(extras).filter((entry): entry is [string, string] => typeof entry[1] === "string") : []));
  return { ...safe, ...readPreferences() };
}
export function updateConstellation(patch: Partial<ConstellationState>, replace = false) {
  recordPreferenceChoices(patch);
  const value = { ...readConstellationState(), ...patch };
  persistPreferences(value, true);
  visitExtras = { q: value.q, type: value.type, view: value.view };
  try { localStorage.setItem(storageKey, JSON.stringify(visitExtras)); } catch { /* URL state is still shareable. */ }
  const url = new URL(location.href); url.search = constellationQuery(value).toString();
  if (url.href !== location.href) window.history[replace ? "replaceState" : "pushState"](window.history.state, "", url);
  window.dispatchEvent(new Event("interactup:preferences"));
}
export function useConstellation(initial: ConstellationState) {
  const raw = useSyncExternalStore(subscribePreferences, () => JSON.stringify(readConstellationState()), () => JSON.stringify(initial));
  return JSON.parse(raw) as ConstellationState;
}
