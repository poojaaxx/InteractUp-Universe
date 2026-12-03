"use client";
import { useSyncExternalStore } from "react";
import { readPreferences, subscribePreferences, updatePreferences } from "@/features/discovery/preferences";
import type { AudiencePreference } from "@/features/discovery/content";
export function useAudience() {
  const audience = useSyncExternalStore(subscribePreferences, () => readPreferences().audience, () => "all" as AudiencePreference);
  return [audience, (value: AudiencePreference) => updatePreferences({ audience: value, initiative: null })] as const;
}
