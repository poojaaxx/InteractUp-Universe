"use client";

import { useSyncExternalStore } from "react";
import { isGoal, type GoalId } from "@/features/home/goals";

function subscribe(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener("interactup:goal", callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener("interactup:goal", callback);
  };
}

function getSnapshot(): GoalId {
  const value = new URLSearchParams(window.location.search).get("goal");
  return isGoal(value) ? value : "confidence";
}

export function useGoal() {
  const goal = useSyncExternalStore(subscribe, getSnapshot, () => "confidence" as GoalId);
  function selectGoal(value: GoalId) {
    const url = new URL(window.location.href);
    url.searchParams.set("goal", value);
    window.history.replaceState(window.history.state, "", url);
    window.dispatchEvent(new Event("interactup:goal"));
  }
  return [goal, selectGoal] as const;
}
