"use client";
import { ContextLink } from "@/components/navigation/context-link";
import { audienceRoutes } from "./audience-routes";
import { useSyncExternalStore } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { useAudience } from "@/hooks/use-audience";
import { useGoal } from "@/hooks/use-goal";
import { goals } from "@/features/home/goals";
import { clearPreferences, getStorageAvailable, subscribePreferences } from "./preferences";
import { audiences } from "./content";
import { TransitionPanel } from "@/components/ui/transition-panel";
import { useDestination } from "@/components/navigation/experience-provider";
export function AudienceDiscovery() {
    const [audience, selectAudience] = useAudience(), [goal] = useGoal();
    const navigate = useDestination();
    const available = useSyncExternalStore(subscribePreferences, getStorageAvailable, () => true);
    const current = audiences.find(item => item.id === audience);
    return <section id="audience" tabIndex={-1} className="audience-section section-pad" data-surface="light" aria-labelledby="audience-title">
    <div className="container">
      <div className="section-intro"><p className="section-kicker">01 / FIND YOUR STARTING POINT</p><h2 id="audience-title">Different people.<br /><span className="indent-line">Different paths.</span></h2><p>You bring the curiosity.<br />Start wherever you are.</p></div>
      <div className="audience-layout">
        <div className="audience-index" role="group" aria-label="Choose your audience">
          {audiences.map((item, index) => <button key={item.id} aria-pressed={audience === item.id} onClick={() => selectAudience(item.id)}><span className="index-number">0{index + 1}</span><span>{item.label}</span>{audience === item.id ? <Check size={22} aria-hidden="true"/> : <ArrowUpRight size={22} aria-hidden="true"/>}</button>)}
          <button className="browse-everyone" onClick={() => selectAudience("all")} aria-pressed={audience === "all"}>Browse for everyone <span aria-hidden="true">↗</span></button>
        </div>
        <div className="audience-panel" data-audience={audience}>
          <svg className="audience-lines" viewBox="0 0 600 500" fill="none" aria-hidden="true"><path d="M-40 460C180 380 60 0 300 100S370 530 660 200" stroke="currentColor" strokeWidth="50"/><path d="M-30 500C250 460 160 170 450 240S610 390 680 20" stroke="currentColor" strokeWidth="2"/></svg>
          <TransitionPanel identity={audience}><p className="section-kicker">{current ? current.label : "NO SINGLE WAY TO GROW"}</p><h3>{current?.line || "There’s room for your kind of curious."}</h3><p>{current?.description || "Speaking, learning, exchanging ideas. Explore different ways to take part without choosing a profile first."}</p><p className="audience-goal">Your current direction <strong>{goals.find(item => item.id === goal)?.title}</strong></p><button className="editorial-link" onClick={() => navigate(audience === "companies" ? "companies" : audience === "institutions" ? "institutions" : "explore")}>{current?.action || "See the possibilities"}<ArrowUpRight size={21} aria-hidden="true"/></button>{current && <ContextLink className="editorial-link audience-guide-entrance" href={audienceRoutes[current.id]}>Open the full {current.label.toLowerCase()} guide<ArrowUpRight size={18} aria-hidden="true"/></ContextLink>}</TransitionPanel>
        </div>
      </div>
      <div className="preference-note"><p>{available ? "Your preferences stay in this browser. No account needed." : "Storage is unavailable. Your choices still work for this visit."} Recommendations are editorial suggestions, not eligibility rules.</p><button onClick={clearPreferences}>Clear preferences</button></div>
    </div>
  </section>;
}
