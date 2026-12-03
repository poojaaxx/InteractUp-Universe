"use client";
import { useSyncExternalStore } from "react";
import type { GoalId } from "@/features/home/goals";
import { isGoal } from "@/features/home/goals";
import { isAudience, isInitiative, type AudiencePreference, type InitiativeId } from "@/features/discovery/content";
const key = "interactup.practice-demo.v1", event = "interactup:practice-demo";
const contextKey = "interactup.practice-context.v1";
export type PracticeContext = { goal: GoalId; audience: AudiencePreference; initiative: InitiativeId | null; prompt: string };
let visitContext = "";
let completedThisVisit = false;
function snapshot() {
  try { return localStorage.getItem(key) === "timer-complete" || completedThisVisit; } catch { return completedThisVisit; }
}
function subscribe(callback: () => void) {
  window.addEventListener(event, callback); window.addEventListener("storage", callback);
  return () => { window.removeEventListener(event, callback); window.removeEventListener("storage", callback); };
}
export function finishLocalPractice(context?: PracticeContext) {
  completedThisVisit = true;
  visitContext = context ? JSON.stringify(context) : "";
  try { localStorage.setItem(key, "timer-complete"); } catch { /* Session-only feedback remains available. */ }
  try { if (visitContext) localStorage.setItem(contextKey, visitContext); } catch { /* Session context remains available. */ }
  window.dispatchEvent(new Event(event));
}
export function clearLocalPractice() {
  completedThisVisit = false;
  visitContext = "";
  try { localStorage.removeItem(key); } catch { /* No persistent storage is required. */ }
  try { localStorage.removeItem(contextKey); } catch { /* Session reset still works. */ }
  window.dispatchEvent(new Event(event));
}
export function useLocalPractice() { return useSyncExternalStore(subscribe, snapshot, () => false); }
function contextSnapshot() { try { return localStorage.getItem(contextKey) || visitContext; } catch { return visitContext; } }
export function usePracticeContext(): PracticeContext | null {
  const raw = useSyncExternalStore(subscribe, contextSnapshot, () => "");
  try {
    const value = JSON.parse(raw);
    return value && isGoal(value.goal) && isAudience(value.audience) && (value.initiative === null || isInitiative(value.initiative)) && typeof value.prompt === "string" ? value : null;
  } catch { return null; }
}
