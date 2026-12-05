"use client";
import { useHydrated } from "@/hooks/use-hydrated";
import { useEffect } from "react";
import { ArrowUpRight, Search, X, List, Waypoints } from "lucide-react";
import { audiences, initiatives, programmeTypes, type AudiencePreference, type InitiativeId } from "@/features/discovery/content";
import { goals, type GoalId } from "@/features/home/goals";
import { persistPreferences } from "@/features/discovery/preferences";
import { useMediaQuery } from "@/hooks/use-media-query";
import { ContextLink } from "@/components/navigation/context-link";
import { InitiativeArt } from "@/features/discovery/initiative-art";
import { InitiativeDetail } from "./initiative-detail";
import { WovenLandscape } from "./woven-landscape";
import { matchingInitiatives, recommendationReason } from "./catalogue";
import { useConstellation, updateConstellation, readConstellationState } from "./state";
import type { ConstellationState } from "./model";

export function ConstellationExperience({ initial }: { initial: ConstellationState }) {
  const state = useConstellation(initial);
  const hydrated = useHydrated();
  const wide = useMediaQuery("(min-width: 900px)");
  const immersive = state.view === "immersive" || state.view === "auto" && wide;
  const matching = matchingInitiatives(state);
  const selected = initiatives.find(item => item.id === state.initiative);
  const outside = !!selected && !matching.some(item => item.id === selected.id);
  const records = outside ? [selected!, ...matching] : matching;
  const direction = goals.find(item => item.id === state.goal)!;
  useEffect(() => {
    document.querySelector(".constellation-shell")?.setAttribute("data-interactive", "true");
    // Hydration starts from server HTML; resume the actual browser snapshot before saving.
    const actual = readConstellationState();
    persistPreferences({ goal: actual.goal, audience: actual.audience, filter: actual.filter, initiative: actual.initiative });
    window.dispatchEvent(new Event("interactup:preferences"));
  }, [state.goal, state.audience, state.filter, state.initiative]);
  function choose(id: InitiativeId, detail = false) {
    updateConstellation({ initiative: id });
    if (detail || !matchMedia("(min-width: 900px)").matches) requestAnimationFrame(() => {
      const heading = document.getElementById("detail-title");
      heading?.focus({ preventScroll: true }); heading?.scrollIntoView({ block: "start" });
    });
  }
  function clear() { updateConstellation({ filter: "all", audience: "all", q: "", type: "all", initiative: null }); }
  function clearFilter(patch: Partial<ConstellationState>, selector: string) {
    updateConstellation(patch);
    requestAnimationFrame(() => document.querySelector<HTMLElement>(selector)?.focus({ preventScroll: true }));
  }
  return <div className="constellation-shell" data-surface="light" data-goal={state.goal}>
    <noscript><style>{'.constellation-workspace[data-view] .spatial-view{display:none!important}.constellation-workspace[data-view] .directory-view{display:block!important}'}</style><p className="container">Interactive filters need JavaScript. Browse the directory and official source links below.</p></noscript>
    <div className="container">
      <div className="constellation-breadcrumb"><ContextLink href="/">Home</ContextLink><span aria-hidden="true">/</span><span>Community Constellation</span><span className="catalogue-edition">FIELD GUIDE / 001</span></div>
      <header className="constellation-intro"><div><p className="section-kicker">INDIVIDUAL AMBITIONS. CONNECTED POSSIBILITIES.</p><h1>Find where<br/><em>you connect.</em></h1></div><div className="constellation-intro-copy"><p>Speaking. Sharing. Starting something.<br/>Follow an interest into a real possibility.</p><p className="catalogue-scope">{initiatives.length} source-linked references, thoughtfully connected. Current participation is unverified.</p></div></header>
      <fieldset aria-busy={!hydrated} className="constellation-interaction-layer"><legend className="sr-only">Community Constellation discovery</legend><div className="constellation-direction"><div><span className="section-kicker">YOUR STARTING DIRECTION</span><p>Highlighted for {direction.short.toLowerCase()}. Filters decide which paths appear.</p></div><div role="group" aria-label="Recommendation direction">{goals.map(item => <button key={item.id} aria-pressed={state.goal === item.id} onClick={() => updateConstellation({ goal: item.id })}>{item.short}<span aria-hidden="true">{state.goal === item.id ? "↗" : "·"}</span></button>)}</div></div>
      <section className="constellation-search-section" aria-label="Find initiatives">
        <label className="constellation-search"><span>Search initiatives</span><div><Search size={21} aria-hidden="true"/><input disabled={!hydrated} type="search" name="q" placeholder="A name, a skill, a possibility…" value={state.q} maxLength={80} onChange={event => updateConstellation({ q: event.target.value },true)}/></div></label>
        <label>Goal filter<select disabled={!hydrated} aria-label="Constellation goal filter" value={state.filter} onChange={event => updateConstellation({ filter: event.target.value as GoalId | "all" })}><option value="all">Any direction</option>{goals.map(item => <option key={item.id} value={item.id}>{item.short}</option>)}</select></label>
        <label>Audience<select disabled={!hydrated} aria-label="Constellation audience filter" value={state.audience} onChange={event => updateConstellation({ audience: event.target.value as AudiencePreference })}><option value="all">Everyone</option>{audiences.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
        <label>Programme type<select disabled={!hydrated} aria-label="Constellation programme type" value={state.type} onChange={event => updateConstellation({ type: event.target.value as ConstellationState["type"] })}><option value="all">All types</option>{programmeTypes.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
      </section>
      <div className="constellation-active-filters" aria-label="Active discovery choices"><span>{state.filter === "all" && state.audience === "all" && state.type === "all" && !state.q ? "All references · Browse freely" : "Your filters"}</span>{state.q && <button onClick={() => clearFilter({ q: "" }, ".constellation-search input")}>Search: {state.q}<X size={14} aria-hidden="true"/><span className="sr-only"> Clear search</span></button>}{state.filter !== "all" && <button onClick={() => clearFilter({ filter: "all" }, '[aria-label="Constellation goal filter"]')}>{goals.find(item => item.id === state.filter)?.short}<X size={14} aria-hidden="true"/><span className="sr-only"> Clear goal filter</span></button>}{state.audience !== "all" && <button onClick={() => clearFilter({ audience: "all" }, '[aria-label="Constellation audience filter"]')}>{audiences.find(item => item.id === state.audience)?.label}<X size={14} aria-hidden="true"/><span className="sr-only"> Clear audience filter</span></button>}{state.type !== "all" && <button onClick={() => clearFilter({ type: "all" }, '[aria-label="Constellation programme type"]')}>{programmeTypes.find(item => item.id === state.type)?.label}<X size={14} aria-hidden="true"/><span className="sr-only"> Clear programme type</span></button>}<button className="clear-discovery" onClick={clear}>Clear all filters</button></div>
      <div id="constellation-results" className="constellation-results-head" tabIndex={-1}><p className="constellation-status" role="status">{matching.length} matching {matching.length === 1 ? "reference" : "references"}{selected ? ` · Selected: ${selected.name}${outside ? " (shown separately outside filters)" : ""}` : state.audience === "companies" && matching.length === 0 ? " · Official collaboration pathway below" : matching.length ? " · Select a path to begin" : " · Broaden your filters to explore"}</p><div className="constellation-view-controls" role="group" aria-label="Discovery view"><button aria-pressed={immersive} onClick={() => updateConstellation({ view: "immersive" })}><Waypoints size={17} aria-hidden="true"/>Immersive</button><button aria-pressed={!immersive} onClick={() => updateConstellation({ view: "directory" })}><List size={17} aria-hidden="true"/>Directory</button></div></div>
      <div className="constellation-workspace" data-view={state.view}>
        <div className="constellation-exploration">
          {state.audience === "companies" && matching.length === 0 && !selected ? <div className="organization-alternative"><p className="section-kicker">FOR COMPANIES & COLLABORATORS</p><h2>A shared ambition.<br/><em>An open conversation.</em></h2><div className="organization-weave" aria-hidden="true"><svg viewBox="0 0 600 160" fill="none"><path d="M-20 130C130 160 180 0 330 60S440 160 620 25" stroke="currentColor" strokeWidth="28"/><path d="M-20 30C160 0 200 170 390 85S500 5 620 90" stroke="#7957ff" strokeWidth="14"/></svg></div><p>No company-specific programme is verified in this catalogue. InteractUp publishes a contact for partnership queries. Start there to discuss whether your objective fits.</p><ContextLink className="editorial-link" href="/" hash="companies">Explore the company pathway<ArrowUpRight size={19} aria-hidden="true"/></ContextLink><a className="editorial-link" href="https://wa.me/918383848516" target="_blank" rel="noreferrer">Official partnership-query contact<ArrowUpRight size={19} aria-hidden="true"/><span className="sr-only">, opens WhatsApp in a new tab</span></a></div> : records.length ? <>
            {outside && <p className="pinned-selection-note">{selected!.name} is kept separately because you chose it. Clear selection to show only matching results.</p>}
            <div className="spatial-view"><WovenLandscape records={records} selected={state.initiative} goal={state.goal} onSelect={choose}/></div>
            <div className="directory-view"><ol className="constellation-directory" aria-label="Initiative directory">{records.map((item,index) => <li key={item.id} data-selected={state.initiative === item.id}><div className="directory-art" aria-hidden="true"><InitiativeArt kind={item.art}/></div><div><span className="section-kicker">0{index+1} / {programmeTypes.find(type => type.id === item.catalogue.type)?.label}</span><button id={`directory-node-${item.id}`} aria-pressed={state.initiative === item.id} aria-controls="initiative-detail" onClick={() => choose(item.id)}>{item.name}<ArrowUpRight size={20} aria-hidden="true"/></button><p>{item.summary}</p><p className="directory-reason">{recommendationReason(item,state)}</p><a href={item.source.url} target="_blank" rel="noreferrer">Official source<span className="sr-only"> — {item.name}, opens a new tab</span> ↗</a></div></li>)}</ol></div>
          </> : <div className="constellation-empty"><span className="section-kicker">A DIFFERENT WAY IN</span><h2>No references match<br/>these choices.</h2><p>Try “speaking”, “startup” or “learning”, or broaden your filters. These suggestions are not eligibility rules.</p><button className="editorial-link" onClick={clear}>Browse all references<ArrowUpRight size={19} aria-hidden="true"/></button>{state.audience === "institutions" && <ContextLink className="editorial-link" href="/" hash="institutions">Explore institutional learning<ArrowUpRight size={19} aria-hidden="true"/></ContextLink>}</div>}
          <div className="exploration-actions"><button onClick={() => { updateConstellation({ initiative: null }); requestAnimationFrame(() => document.querySelector<HTMLInputElement>('.constellation-search input')?.focus()); }}>Clear selected path</button>{selected && <a href="#initiative-detail">Read selected detail <ArrowUpRight size={16} aria-hidden="true"/></a>}<ContextLink href="/" hash={state.audience === "companies" || state.audience === "institutions" ? state.audience : "practice"}>Continue on the homepage<ArrowUpRight size={16} aria-hidden="true"/></ContextLink></div>
        </div>
        <InitiativeDetail item={selected} state={state} outside={outside} onSelect={choose}/>
      </div>
      </fieldset><footer className="constellation-footer"><p>Editorial connections, real sources.<br/><span>Programme types, audience tags and recommendations are our curation, not official eligibility. This is an independent redesign concept.</span><span>Search, filters and view choices may stay in this browser. Clear all filters resets search and filtering; your view choice is kept. No account or application is created.</span></p><ContextLink className="editorial-link" href="/">Back to your homepage<ArrowUpRight size={18} aria-hidden="true"/></ContextLink></footer>
    </div>
  </div>;
}
