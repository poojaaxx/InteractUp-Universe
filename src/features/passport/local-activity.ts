"use client";
import { accountRecord, accountSnapshot } from "@/features/account/channel";
import { recordPractice, clearPracticeEvents } from "@/features/growth/store";
import { useSyncExternalStore } from "react";
import type { GoalId } from "@/features/home/goals";
import { isGoal } from "@/features/home/goals";
import { isAudience, isInitiative, type AudiencePreference, type InitiativeId } from "@/features/discovery/content";
const key = "interactup.practice-demo.v1", event = "interactup:practice-demo";
const contextKey = "interactup.practice-context.v1";
export type PracticeContext = { goal: GoalId; audience: AudiencePreference; initiative: InitiativeId | null; prompt: string };
let visitContext = "";
let completedThisVisit = false;
let practiceVolatile = false;
function snapshot() {
  if(accountSnapshot().mode==="account")return !!accountRecord()?.events.some(e=>e.kind==="practice"||e.kind==="legacy-practice");
  if(accountSnapshot().mode!=="guest")return false;
  try { return practiceVolatile ? completedThisVisit : localStorage.getItem(key) === "timer-complete"; } catch { return completedThisVisit; }
}
function subscribe(callback: () => void) {
  window.addEventListener("interactup:growth", callback); window.addEventListener(event, callback); window.addEventListener("storage", callback);
  return () => { window.removeEventListener("interactup:growth", callback); window.removeEventListener(event, callback); window.removeEventListener("storage", callback); };
}
export function finishLocalPractice(context?: PracticeContext, sessionId = crypto.randomUUID()) {
  if(accountSnapshot().mode==="loading"||accountSnapshot().mode==="expired")return;
  recordPractice(sessionId, context);
  if(accountSnapshot().mode==="account")return;
  completedThisVisit = true;
  visitContext = context ? JSON.stringify(context) : "";
  try { localStorage.setItem(key, "timer-complete"); practiceVolatile = false; } catch { practiceVolatile = true; /* Session-only feedback remains available. */ }
  try { if (visitContext) localStorage.setItem(contextKey, visitContext); } catch { /* Session context remains available. */ }
  window.dispatchEvent(new Event(event));
}
export function clearLocalPractice() {
  clearPracticeEvents();
  if(accountSnapshot().mode!=="guest")return;
  completedThisVisit = false;
  visitContext = "";
  try { localStorage.removeItem(key); practiceVolatile = false; } catch { practiceVolatile = true; /* No persistent storage is required. */ }
  try { localStorage.removeItem(contextKey); } catch { /* Session reset still works. */ }
  window.dispatchEvent(new Event(event));
}
export function useLocalPractice() { return useSyncExternalStore(subscribe, snapshot, () => false); }
function contextSnapshot() { if(accountSnapshot().mode!=="guest")return ""; try { return practiceVolatile ? visitContext : localStorage.getItem(contextKey) || ""; } catch { return visitContext; } }
export function usePracticeContext(): PracticeContext | null {
  const raw = useSyncExternalStore(subscribe, contextSnapshot, () => "");
  try {
    const value = JSON.parse(raw);
    return value && isGoal(value.goal) && isAudience(value.audience) && (value.initiative === null || isInitiative(value.initiative)) && typeof value.prompt === "string" ? value : null;
  } catch { return null; }
}
