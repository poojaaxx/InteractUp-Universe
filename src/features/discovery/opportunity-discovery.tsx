"use client";
import { SaveOpportunity } from "@/features/growth/opportunity-actions";
import { useState } from "react";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { useGoal } from "@/hooks/use-goal";
import { useAudience } from "@/hooks/use-audience";
import { useDiscovery } from "@/hooks/use-discovery";
import { goals } from "@/features/home/goals";
import { audiences, initiatives, suggestedInitiatives, type AudiencePreference, type Initiative } from "./content";
import { updatePreferences } from "./preferences";
import { InitiativeArt } from "./initiative-art";
import { focusSection } from "@/components/navigation/experience-provider";
function Opportunity({ item, selected }: { item: Initiative; selected: boolean }) {
  const [expanded, setExpanded] = useState(selected);
  return <article data-initiative={item.id} data-selected={selected} className={`opportunity-row opportunity-${item.art}`}>
    <div className="opportunity-art-wrap"><InitiativeArt kind={item.art}/><span className="art-edition">INTERACTUP / A WAY TO BEGIN</span></div>
    <div className="opportunity-copy"><p className="section-kicker">{selected ? "YOUR SELECTED PATH / " : ""}{item.category}</p><h3>{item.name}</h3><p>{item.summary}</p>
      <SaveOpportunity initiative={item.id}/><div className="opportunity-tags">{item.discovery.goals.map(id => <span key={id}>{goals.find(goal => goal.id === id)?.short}</span>)}</div>
      <details className="initiative-details" open={expanded} onToggle={event => setExpanded(event.currentTarget.open)}><summary>Explore {item.name} <span aria-hidden="true">+</span></summary><div><p>{item.detail}</p><p className="source-note">{item.source.caveat}</p><a className="editorial-link" href={item.source.url} target="_blank" rel="noreferrer">Official information <ArrowUpRight size={18} aria-hidden="true"/><span className="sr-only"> — {item.name}, opens a new tab</span></a><p className="source-reviewed">Source reviewed {item.source.reviewed} · Tags are editorial suggestions.</p></div></details>
      {selected && <button className="editorial-link selected-practice" onClick={() => focusSection(item.id === "immersion" ? "institutions" : "practice")}>{item.id === "immersion" ? "Explore the institutional pathway" : "Try a related 30-second prompt"}<ArrowUpRight size={18} aria-hidden="true"/></button>}
    </div>
  </article>;
}
export function OpportunityDiscovery() {
  const [goal] = useGoal(), [audience, selectAudience] = useAudience();
  const { filter, initiative } = useDiscovery();
  const selected = initiatives.find(item => item.id === initiative);
  const matching = suggestedInitiatives(goal, audience).filter(item => filter === "all" || item.discovery.goals.includes(filter));
  if (selected) matching.sort((a, b) => Number(b.discovery.goals.some(tag => selected.discovery.goals.includes(tag))) - Number(a.discovery.goals.some(tag => selected.discovery.goals.includes(tag))));
  const outside = selected && !matching.some(item => item.id === selected.id);
  const records = selected ? [selected, ...matching.filter(item => item.id !== selected.id)] : matching;
  function broaden() { updatePreferences({ filter: "all", audience: "all", initiative: null }); }
  return <section id="opportunities" tabIndex={-1} className="opportunity-section section-pad" data-surface="light" aria-labelledby="opportunity-title">
    <div className="container">
      <div className="section-intro discovery-intro"><p className="section-kicker">03 / FOLLOW A POSSIBILITY</p><h2 id="opportunity-title">Make your<br/><span className="indent-line">next move.</span></h2><p>From an interest to a first step.<br/>Choose a path, then explore how to take part.</p></div>
      <div className="discovery-controls">
        <div className="goal-filters" role="group" aria-label="Filter opportunities by goal"><button aria-pressed={filter === "all"} onClick={() => updatePreferences({ filter: "all", initiative: null })}>All paths</button>{goals.map(item => <button key={item.id} aria-pressed={filter === item.id} onClick={() => updatePreferences({ filter: item.id, goal: item.id, initiative: null })}>{item.short}</button>)}</div>
        <label className="audience-filter">For <select aria-label="Filter opportunities by audience" value={audience} onChange={event => selectAudience(event.target.value as AudiencePreference)}><option value="all">Everyone</option>{audiences.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
      </div>
      <p className="results-summary" role="status">{matching.length} published {matching.length === 1 ? "reference" : "references"}{filter === "all" ? ` · Your ${goals.find(item => item.id === goal)?.short.toLowerCase()} direction comes first` : " matching your chosen filter"}.{selected && ` ${selected.name} stays first because you selected it.`}</p>
      {selected && <div className="selection-context"><span className="thread-knot" aria-hidden="true"/><div><strong>Following {selected.name}</strong><p>{outside ? "This path sits outside your current filters. It is shown separately because you chose it; matching results remain below." : "Your chosen path is open below. Related references follow, ranked by your direction."}</p></div><button onClick={() => updatePreferences({ initiative: null })}>Clear selected path</button></div>}
      <div className="opportunity-list">{records.map(item => <Opportunity key={`${item.id}-${item.id === initiative}`} item={item} selected={item.id === initiative}/>)}</div>
      {(records.length === 0 || audience === "companies") && <div className="discovery-empty"><h3>{audience === "companies" ? "A conversation before a programme." : "No published references match this combination."}</h3><p>{audience === "companies" ? "We have no verified company programme in this catalogue. InteractUp publishes a partnership-query contact; explore that context before making an enquiry." : "These editorial filters are not eligibility rules. Try a broader view, or explore collaboration below."}</p><button className="editorial-link" onClick={broaden}>Reset discovery <RotateCcw size={18} aria-hidden="true"/></button><a className="editorial-link" href="#companies">Explore collaboration <ArrowUpRight size={18} aria-hidden="true"/></a></div>}
      {(filter !== "all" || audience !== "all" || selected) && records.length > 0 && <button className="editorial-link broaden-discovery" onClick={broaden}>Browse all opportunities <RotateCcw size={18} aria-hidden="true"/></button>}
      <aside className="schedule-note"><span className="schedule-mark" aria-hidden="true">↗</span><div><h3>Looking for the next event?</h3><p>We have not verified a current event schedule. Confirm dates, eligibility and availability before making plans.</p></div><a className="editorial-link" href="https://www.interactup.in/#announcements" target="_blank" rel="noreferrer">Check official announcements <ArrowUpRight size={19} aria-hidden="true"/><span className="sr-only">, opens a new tab</span></a></aside>
    </div>
  </section>;
}
