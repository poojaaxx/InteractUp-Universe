"use client";
import { createContext, useContext, useEffect, type ReactNode } from "react";
import { persistPreferences, readPreferences, updatePreferences } from "@/features/discovery/preferences";
import type { AudienceId } from "@/features/discovery/content";

const destinations = {
  explore: "opportunities", events: "opportunities", navigator: "audience", about: "about",
  students: "audience", professionals: "audience", participants: "audience", founders: "audience",
  institutions: "institutions", companies: "companies", ecosystem: "ecosystem", passport: "passport", practice: "practice",
} as const;
export type Destination = keyof typeof destinations;
const audienceDestinations: Partial<Record<Destination, AudienceId>> = { students: "students", professionals: "professionals", participants: "participants", founders: "founders", institutions: "institutions", companies: "companies" };

export function focusSection(id: string) {
  const section = document.getElementById(id);
  if (!section) return;
  const url = new URL(window.location.href); url.hash = id;
  window.history.pushState(window.history.state, "", url);
  // Allow a closing native dialog to restore its trigger before moving focus to the destination.
  requestAnimationFrame(() => requestAnimationFrame(() => {
    section.focus({ preventScroll: true }); section.scrollIntoView({ block: "start" });
  }));
}
function navigate(destination: Destination) {
  const audience = audienceDestinations[destination];
  if (audience) updatePreferences({ audience });
  const profile = readPreferences().audience;
  const target = destination === "explore" && (profile === "companies" || profile === "institutions") ? profile : destinations[destination];
  focusSection(target);
}
const ExperienceContext = createContext<((destination: Destination) => void) | null>(null);
export function useDestination() {
  const context = useContext(ExperienceContext);
  if (!context) throw new Error("Destination controls require ExperienceProvider.");
  return context;
}
export function ExperienceProvider({ children }: { children: ReactNode }) {
  useEffect(() => { persistPreferences(readPreferences()); window.dispatchEvent(new Event("interactup:preferences")); }, []);
  return <ExperienceContext value={navigate}>{children}</ExperienceContext>;
}
