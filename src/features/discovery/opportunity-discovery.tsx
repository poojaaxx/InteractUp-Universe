"use client";
import { useState } from "react";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { useGoal } from "@/hooks/use-goal";
import { useAudience } from "@/hooks/use-audience";
import { goals, type GoalId } from "@/features/home/goals";
import { audiences, suggestedInitiatives, type AudiencePreference } from "./content";
import { InitiativeArt } from "./initiative-art";
export function OpportunityDiscovery() {
    const [goal, selectGoal] = useGoal(), [audience, selectAudience] = useAudience();
    const [filter, setFilter] = useState<GoalId | "all">("all");
    const records = suggestedInitiatives(goal, audience).filter(item => filter === "all" || item.discovery.goals.includes(filter));
    return <section id="opportunities" tabIndex={-1} className="opportunity-section section-pad" data-surface="light" aria-labelledby="opportunity-title">
    <div className="container">
      <div className="section-intro"><p className="section-kicker">03 / FROM CURIOUS TO INVOLVED</p><h2 id="opportunity-title">Make your<br /><span className="indent-line">next move.</span></h2><p>Explore published initiatives.<br />Find something that speaks to you.</p></div>
      <div className="discovery-controls">
        <div className="goal-filters" role="group" aria-label="Filter opportunities by goal"><button aria-pressed={filter === "all"} onClick={() => setFilter("all")}>All paths</button>{goals.map(item => <button key={item.id} aria-pressed={filter === item.id} onClick={() => { setFilter(item.id); selectGoal(item.id); }}>{item.short}</button>)}</div>
        <label className="audience-filter">For <select aria-label="Filter opportunities by audience" value={audience} onChange={event => selectAudience(event.target.value as AudiencePreference)}><option value="all">Everyone</option>{audiences.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
      </div>
      <p className="results-summary" role="status">{records.length} published {records.length === 1 ? "reference" : "references"}{filter === "all" ? ` · Your ${goals.find(item => item.id === goal)?.short.toLowerCase()} direction comes first` : " matching these editorial tags"}.</p>
      <div className="opportunity-list">{records.map((item, index) => <article key={item.id} className={`opportunity-row opportunity-${item.art}`}>
        <div className="opportunity-art-wrap"><InitiativeArt kind={item.art}/><span className="art-edition">INTERACTUP / A WAY TO BEGIN</span></div>
        <div className="opportunity-copy"><p className="section-kicker">{String(index + 1).padStart(2, "0")} / {item.category}</p><h3>{item.name}</h3><p>{item.summary}</p><div className="opportunity-tags">{item.discovery.goals.map(id => <span key={id}>{goals.find(item => item.id === id)?.short}</span>)}</div>
          <details className="initiative-details"><summary>Explore {item.name} <span aria-hidden="true">+</span></summary><div><p>{item.detail}</p><p className="source-note">{item.source.caveat}</p><a className="editorial-link" href={item.source.url} target="_blank" rel="noreferrer">Official information <ArrowUpRight size={18} aria-hidden="true"/><span className="sr-only"> — {item.name}, opens a new tab</span></a><p className="source-reviewed">Source reviewed {item.source.reviewed} · Discovery tags are our editorial suggestions.</p></div></details>
        </div>
      </article>)}</div>
      {records.length === 0 && <div className="discovery-empty"><h3>No published references match this combination.</h3><p>These editorial filters are not eligibility rules. Try a broader view, or explore collaboration below.</p><button className="editorial-link" onClick={() => { setFilter("all"); selectAudience("all"); }}>Reset discovery <RotateCcw size={18} aria-hidden="true"/></button><a className="editorial-link" href="#companies">Explore collaboration <ArrowUpRight size={18} aria-hidden="true"/></a></div>}
      <aside className="schedule-note"><span className="schedule-mark" aria-hidden="true">↗</span><div><h3>Looking for the next event?</h3><p>We have not verified a current event schedule. Check dates, eligibility and availability with InteractUp before making plans.</p></div><a className="editorial-link" href="https://www.interactup.in/" target="_blank" rel="noreferrer">Check the official site <ArrowUpRight size={19} aria-hidden="true"/><span className="sr-only">, opens a new tab</span></a></aside>
    </div>
  </section>;
}
