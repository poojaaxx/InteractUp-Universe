"use client";
import { useSyncExternalStore } from "react";
import type { GrowthRecord } from "@/features/growth/model";
import type { Preferences } from "@/features/discovery/preferences";
type AccountSnapshot = { mode: "guest" | "loading" | "account" | "expired"; userId: string; message: string; revision: number; pending: boolean };
const initial: AccountSnapshot = { mode: "guest", userId: "", message: "", revision: 0, pending: false };
let state = initial;
let record: GrowthRecord | null = null;
let preferences: Preferences | null = null;
let writer: ((record: GrowthRecord, preferences: Preferences) => void) | null = null;
function emit() { window.dispatchEvent(new Event("interactup:account")); window.dispatchEvent(new Event("interactup:growth")); window.dispatchEvent(new Event("interactup:preferences")); }
export function setAccountState(patch: Partial<AccountSnapshot>, next?: GrowthRecord | null, prefs?: Preferences | null) { state = { ...state, ...patch }; if (next !== undefined) record = next; if (prefs !== undefined) preferences = prefs; emit(); }
export function accountSnapshot() { return state; }
export function accountRecord() { return record; }
export function accountPreferences() { return preferences; }
export function setAccountWriter(value: typeof writer) { writer = value; }
export function writeAccountRecord(next: GrowthRecord) { if (state.mode !== "account" || !writer || !preferences) return false; record = next; writer(next, preferences); emit(); return true; }
export function writeAccountPreferences(next: Preferences) { if (state.mode !== "account" || !writer || !record) return; preferences = next; writer(record, next); emit(); }
export function clearAccountMemory() { state = initial; record = null; preferences = null; writer = null; emit(); }
export function useAccountMode() { return useSyncExternalStore(callback => { window.addEventListener("interactup:account", callback); return () => window.removeEventListener("interactup:account", callback); }, () => state, () => initial); }

let tabId="";
export function accountTabId(){return tabId||=crypto.randomUUID();}
export function broadcastSessionChange(){if(typeof BroadcastChannel==="undefined")return;const channel=new BroadcastChannel("interactup-account-session");channel.postMessage({source:accountTabId(),type:"session-changed"});channel.close();}
