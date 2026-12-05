"use client";
import { initializeGrowth } from "@/features/growth/store";
import { createContext, useContext, useEffect, type ReactNode } from "react";
import { persistPreferences, readPreferences, updatePreferences } from "@/features/discovery/preferences";
import type { AudienceId } from "@/features/discovery/content";
import { useRouter, usePathname } from "next/navigation";
import { journeyHref } from "./context-link";

const destinations = {
  explore: "opportunities", events: "opportunities", navigator: "audience", about: "about",
  students: "audience", professionals: "audience", participants: "audience", founders: "audience",
  institutions: "institutions", companies: "companies", ecosystem: "ecosystem", passport: "passport", practice: "practice",
  constellation: "constellation",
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
function navigate(destination: Destination, route: (href: string) => void) {
  if (destination === "constellation") { route(journeyHref("/constellation")); return; }
  const audience = audienceDestinations[destination];
  if (audience) updatePreferences({ audience });
  const profile = readPreferences().audience;
  const target = destination === "explore" && (profile === "companies" || profile === "institutions") ? profile : destinations[destination];
  if (document.getElementById(target)) focusSection(target);
  else route(journeyHref("/", target));
}
const ExperienceContext = createContext<((destination: Destination) => void) | null>(null);
export function useDestination() {
  const context = useContext(ExperienceContext);
  if (!context) throw new Error("Destination controls require ExperienceProvider.");
  return context;
}
export function ExperienceProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  useEffect(() => { initializeGrowth(); persistPreferences(readPreferences()); window.dispatchEvent(new Event("interactup:preferences")); }, []);
  useEffect(() => {
    let id: string;
    try { id = decodeURIComponent(window.location.hash.slice(1)); } catch { return; }
    if (!id) return;
    let disposed = false;
    function focusDestination() {
      const target = document.getElementById(id);
      if (!target || disposed) return false;
      observer.disconnect();
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (disposed) return;
        target.focus({ preventScroll: true }); target.scrollIntoView({ block: "start" });
      }));
      return true;
    }
    const observer = new MutationObserver(focusDestination);
    if (!focusDestination()) observer.observe(document.body, { childList: true, subtree: true });
    const timeout = window.setTimeout(() => observer.disconnect(), 5000);
    return () => { disposed = true; observer.disconnect(); clearTimeout(timeout); };
  }, [pathname]);
  return <ExperienceContext value={destination => navigate(destination, href => router.push(href))}>{children}</ExperienceContext>;
}
