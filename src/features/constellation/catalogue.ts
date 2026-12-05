import { initiatives, initiativeRelationship, type Initiative } from "@/features/discovery/content";
import { goals } from "@/features/home/goals";
import type { ConstellationState } from "./state";

export function matchingInitiatives(state: ConstellationState) {
  const words = state.q.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
  return initiatives.filter(item => {
    const text = [item.name, item.summary, item.detail, item.category, ...item.catalogue.keywords].join(" ").toLocaleLowerCase();
    return words.every(word => text.includes(word)) && (state.filter === "all" || item.discovery.goals.includes(state.filter)) && (state.audience === "all" || item.discovery.audiences.includes(state.audience)) && (state.type === "all" || item.catalogue.type === state.type);
  }).sort((a, b) => Number(b.discovery.goals.includes(state.goal)) - Number(a.discovery.goals.includes(state.goal)));
}
export function relatedInitiatives(current: Initiative) {
  return initiatives.filter(item => initiativeRelationship(current, item).length > 0);
}
export function recommendationReason(item: Initiative, state: ConstellationState) {
  const direction = goals.find(goal => goal.id === state.goal)!;
  return item.discovery.goals.includes(state.goal) ? `Shares your ${direction.short.toLowerCase()} direction${state.audience !== "all" && item.discovery.audiences.includes(state.audience) ? " and selected audience" : ""}.` : `Explore a different direction: ${item.discovery.goals.map(id => goals.find(goal => goal.id === id)?.short.toLowerCase()).join(" / ")}.`;
}
