"use client";
import { useSyncExternalStore } from "react";
import { readPreferences, subscribePreferences } from "@/features/discovery/preferences";
export function useDiscovery() {
  const filter = useSyncExternalStore(subscribePreferences, () => readPreferences().filter, () => "all" as const);
  const initiative = useSyncExternalStore(subscribePreferences, () => readPreferences().initiative, () => null);
  return { filter, initiative };
}
