"use client";
import { useAccountMode } from "@/features/account/channel";
import { Bookmark, Check, ArrowUpRight } from "lucide-react";
import { useGrowth, toggleSaved, addActivity, useGrowthProblem, mutateGrowth } from "./store";
import type { InitiativeId } from "@/features/discovery/content";
import { ContextLink } from "@/components/navigation/context-link";
export function SaveOpportunity({initiative}:{initiative:InitiativeId}){
  const mode=useAccountMode();
  const data=useGrowth(),saved=data.saved.some(s=>s.initiative===initiative),problem=useGrowthProblem();
  return <span className="growth-save-control"><button className="growth-save-button" disabled={mode.mode==="loading"||mode.mode==="expired"} aria-busy={mode.mode==="loading"} aria-pressed={saved} onClick={()=>toggleSaved(initiative)}><Bookmark size={16} aria-hidden="true"/>{saved?(mode.mode==="account"?(mode.pending?"Account save pending":"Saved to account"):(problem?"Saved for this tab":"Saved locally")):"Save opportunity"}</button><span className="sr-only" role="status">{saved?(mode.mode==="account"?"Account save status is shown above. Saving is not registration.":"Saved in this browser. Saving is not registration."):"Not currently saved."}{problem}</span>{problem&&<small className="growth-inline-warning">{problem}</small>}</span>;
}
export function InitiativeProgress({initiative}:{initiative:InitiativeId}){
  const mode=useAccountMode();
  const data=useGrowth(),reviewed=data.events.some(e=>e.kind==="review"&&e.initiative===initiative);
  return <div className="initiative-growth-actions"><SaveOpportunity initiative={initiative}/><button className="growth-review-button" disabled={mode.mode==="loading"||mode.mode==="expired"} aria-pressed={reviewed} onClick={()=>reviewed?mutateGrowth(r=>({...r,events:r.events.filter(e=>!(e.kind==="review"&&e.initiative===initiative))})):addActivity({id:`review:${initiative}`,kind:"review",initiative,at:new Date().toISOString()})}>{reviewed&&<Check size={16} aria-hidden="true"/>}{reviewed?"Information reviewed - undo":"Mark information reviewed"}</button><p>Review is your own acknowledgement after reading, not evidence of attendance or eligibility. Saving is not registration.</p><ContextLink href="/navigator">Plan the next step<ArrowUpRight size={16} aria-hidden="true"/></ContextLink><ContextLink href="/passport">Open your local Passport<ArrowUpRight size={16} aria-hidden="true"/></ContextLink></div>;
}
