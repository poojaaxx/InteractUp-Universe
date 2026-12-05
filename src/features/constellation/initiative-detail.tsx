"use client";
import Link from "next/link";
import { InitiativeProgress } from "@/features/growth/opportunity-actions";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { audiences, initiatives, initiativeRelationship, programmeTypes, type Initiative, type InitiativeId } from "@/features/discovery/content";
import { goals } from "@/features/home/goals";
import { ContextLink } from "@/components/navigation/context-link";
import { TransitionPanel } from "@/components/ui/transition-panel";
import { InitiativeArt } from "@/features/discovery/initiative-art";
import { relatedInitiatives, recommendationReason } from "./catalogue";
import type { ConstellationState } from "./model";

export function InitiativeDetail({ item, state, outside, onSelect }: { item: Initiative | undefined; state: ConstellationState; outside: boolean; onSelect: (id: InitiativeId, detail?: boolean) => void }) {
  const company = state.audience === "companies";
  return <aside id="initiative-detail" className="constellation-detail" aria-labelledby="detail-title" tabIndex={-1}>
    <TransitionPanel identity={item?.id || "choose"}>
      {item ? <>
        <div className="detail-art"><InitiativeArt kind={item.art}/><span>YOUR NEXT POSSIBILITY / 0{initiatives.findIndex(record => record.id === item.id)+1}</span></div>
        <p className="section-kicker">{programmeTypes.find(type => type.id === item.catalogue.type)?.label}</p>
        <h2 id="detail-title" tabIndex={-1}>{item.name}</h2>
        <p className="detail-match">{outside ? "You chose this path outside your current filters. Your matching results remain unchanged." : recommendationReason(item,state)}</p>
        <p className="detail-description">{item.detail}</p>
        <dl className="initiative-facts"><div><dt>Directions</dt><dd>{item.discovery.goals.map(id => goals.find(goal => goal.id === id)?.short).join(" / ")}</dd></div><div><dt>Relevant for</dt><dd>{item.discovery.audiences.map(id => audiences.find(audience => audience.id === id)?.label).join(", ")}</dd></div><div><dt>Taking part</dt><dd>{item.catalogue.participation}</dd></div><div><dt>Information status</dt><dd>{item.catalogue.verification === "archive-reference" ? "Archive reference" : "Published description"} · Current availability unverified</dd></div></dl>
        <a className="editorial-link detail-official" href={item.source.url} target="_blank" rel="noreferrer">Read official information<ArrowUpRight size={18} aria-hidden="true"/><span className="sr-only"> — {item.name}, opens a new tab</span></a>
        <InitiativeProgress initiative={item.id}/><Link prefetch={false} className="editorial-link" href={`/participate?kind=participation&initiative=${item.id}`}>Express interest in this prototype<ArrowUpRight size={17} aria-hidden="true"/></Link><p className="detail-source">Reviewed {item.source.reviewed}. {item.source.caveat}</p>
        <div className="detail-action"><span className="section-kicker">ONE USEFUL NEXT STEP</span><ContextLink className="editorial-link" href="/" hash={state.audience === "companies" ? "companies" : state.audience === "institutions" || item.id === "immersion" ? "institutions" : "practice"}>{state.audience === "companies" ? "Explore the company pathway" : state.audience === "institutions" || item.id === "immersion" ? "Explore institutional learning" : "Try the related speaking prompt"}<ArrowUpRight size={18} aria-hidden="true"/></ContextLink><p>{item.id === "immersion" || state.audience === "institutions" || state.audience === "companies" ? "Continue to the existing programme/contact pathway. No enquiry is sent here." : "An original self-guided prompt for your direction. Completion adds only a local demo milestone."}</p></div>
        <div className="constellation-related"><h3>Where this could lead</h3>{relatedInitiatives(item).map(related => <button key={related.id} onClick={() => onSelect(related.id,true)}><span><strong>{related.name}</strong><small>Shared {initiativeRelationship(item,related).map(id => goals.find(goal => goal.id === id)?.short.toLowerCase()).join(" / ")}</small></span><ArrowUpRight size={18} aria-hidden="true"/></button>)}</div>
      </> : <div className="detail-invitation"><span className="section-kicker">FOLLOW YOUR CURIOSITY</span><h2 id="detail-title" tabIndex={-1}>{company ? "Begin with" : "One interest."}<br/><em>{company ? "a clear question." : "Many ways in."}</em></h2><p>{company ? "Outline your objective and intended audience. Ask which existing formats, if any, suit that brief." : "Select a named path to see what it involves, why it relates to your direction and where to go next."}</p><div className="invitation-weave" aria-hidden="true"><svg viewBox="0 0 240 200" fill="none"><path d="M10 140C80 180 40 15 135 60S150 175 235 95" stroke="currentColor" strokeWidth="28"/><path d="M15 80C80 15 100 200 225 45" stroke="#7957ff" strokeWidth="18"/></svg></div><p>{company ? "Preparation guidance, not a company offer or an enquiry submission." : "Five published references. No invented members, live activity or registrations."}</p></div>}
    </TransitionPanel>
    <a className="detail-return" href="#constellation-results"><ArrowLeft size={16} aria-hidden="true"/>Back to exploration</a>
  </aside>;
}
