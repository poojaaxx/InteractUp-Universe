"use client";
import { useSyncExternalStore } from "react";
import { readPreferences, subscribePreferences, updatePreferences } from "@/features/discovery/preferences";
import type { GoalId } from "@/features/home/goals";
export function useGoal() {
  const goal = useSyncExternalStore(subscribePreferences, () => readPreferences().goal, () => "confidence" as GoalId);
  return [goal, (value: GoalId) => updatePreferences({ goal: value, initiative: null })] as const;
}
