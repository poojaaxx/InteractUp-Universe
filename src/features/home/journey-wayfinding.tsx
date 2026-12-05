"use client";
import { ArrowUpRight, Check } from "lucide-react";
import { useGoal } from "@/hooks/use-goal";
import { useAudience } from "@/hooks/use-audience";
import { useDiscovery } from "@/hooks/use-discovery";
import { audiences, initiatives } from "@/features/discovery/content";
import { goals } from "./goals";
import { useLocalPractice } from "@/features/passport/local-activity";
import { focusSection } from "@/components/navigation/experience-provider";

import { ContextLink } from "@/components/navigation/context-link";

export function useNextStep() {
  const [goal] = useGoal(), [audience] = useAudience();
  const { initiative } = useDiscovery();
  const completed = useLocalPractice();
  const selected = initiatives.find(item => item.id === initiative);
  if (audience === "companies") return { id: "companies", label: "Explore collaboration", note: "Start with the published partnership-query contact." };
  if (audience === "institutions") return { id: "institutions", label: "Explore institutional learning", note: "See the published New Delhi immersion programme." };
  if (completed) return { id: "passport", label: "See your local milestone", note: "Your timer finished in this browser. Explore the demo progress." };
  if (selected) return { id: "opportunities", label: `Continue with ${selected.name}`, note: "Your selected path stays open, with official information and a related practice action." };
  return { id: "opportunities", label: "Browse recommended paths", note: `${goals.find(item => item.id === goal)?.title}. Browse published references at your own pace.` };
}

export function HeroQuickAction() {
  const [audience] = useAudience();
  return <button className="hero-quick-action" onClick={() => focusSection(audience === "companies" || audience === "institutions" ? audience : "practice")}>{audience === "companies" || audience === "institutions" ? "Go to your organization pathway" : "Try a 30-second prompt"}<ArrowUpRight size={16} aria-hidden="true"/></button>;
}

export function JourneyWayfinding() {
  const [goal] = useGoal(), [audience] = useAudience();
  const { initiative } = useDiscovery();
  const completed = useLocalPractice(), next = useNextStep();
  const organization = audience === "companies" || audience === "institutions";
  return <nav className="journey-wayfinding" data-goal={goal} aria-label="Your journey and quick actions" data-completed={completed}>
    <div className="container journey-inner"><div className="journey-heading"><span className="section-kicker">YOUR THREAD</span><p>{goals.find(item => item.id === goal)?.short} <span aria-hidden="true">/</span> {audiences.find(item => item.id === audience)?.label || "Everyone"}</p></div>
      <ol className="journey-steps"><li data-reached="true"><a href="#goals">01 Direction</a></li><li data-reached={!!initiative}><ContextLink href="/constellation">02 Discover</ContextLink></li><li data-reached={completed}><a href={organization ? `#${audience}` : "#practice"}>03 {organization ? "Discuss" : "Try"}</a></li><li data-reached={completed}><a href="#passport">{completed ? <Check size={14} aria-hidden="true"/> : "04"} Local progress</a></li></ol>
      <button className="editorial-link" onClick={() => focusSection(next.id)}>{next.label}<ArrowUpRight size={18} aria-hidden="true"/></button>
    </div>
  </nav>;
}

export function ClosingAction() {
  const next = useNextStep();
  return <div className="closing-bottom"><p>{next.note}</p><button className="button button--primary" onClick={() => focusSection(next.id)}>{next.label}<ArrowUpRight size={22} aria-hidden="true"/></button></div>;
}
