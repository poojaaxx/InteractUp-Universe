"use client";
import { useSyncExternalStore } from "react";
const key = "interactup.practice-demo.v1", event = "interactup:practice-demo";
let completedThisVisit = false;
function snapshot() {
  try { return localStorage.getItem(key) === "timer-complete" || completedThisVisit; } catch { return completedThisVisit; }
}
function subscribe(callback: () => void) {
  window.addEventListener(event, callback); window.addEventListener("storage", callback);
  return () => { window.removeEventListener(event, callback); window.removeEventListener("storage", callback); };
}
export function finishLocalPractice() {
  completedThisVisit = true;
  try { localStorage.setItem(key, "timer-complete"); } catch { /* Session-only feedback remains available. */ }
  window.dispatchEvent(new Event(event));
}
export function clearLocalPractice() {
  completedThisVisit = false;
  try { localStorage.removeItem(key); } catch { /* No persistent storage is required. */ }
  window.dispatchEvent(new Event(event));
}
export function useLocalPractice() { return useSyncExternalStore(subscribe, snapshot, () => false); }
