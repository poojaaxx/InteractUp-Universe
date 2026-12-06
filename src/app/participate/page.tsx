import type { Metadata } from "next";
import Link from "next/link";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { isInitiative } from "@/features/discovery/content";
import { RequestForm } from "@/features/requests/request-form";
import "../account.css";
export const metadata:Metadata={title:"Prototype requests | InteractUp Universe"};
export default async function ParticipatePage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
 const params=await searchParams,kind=params.kind==="institution"||params.kind==="company"?params.kind:"participation",selected=isInitiative(params.initiative)?params.initiative:"";
 const copy=kind==="institution"?["LEARNING BEYOND THE CLASSROOM","Prepare a useful conversation.","Record an institutional question about the published learning context. No partnership, availability or reply is promised."]:kind==="company"?["A SHARED POSSIBILITY","Start with a clear intention.","Record a collaboration interest, in your own words. These are visitor intentions, not offered commercial packages."]:["CURIOSITY INTO A NEXT STEP","Express an interest.","Choose a published reference and record your interest. No current event date, place or eligibility is confirmed."];
 return <main data-surface="light" id="main-content" tabIndex={-1} className={`account-surface request-surface request-surface--${kind}`}><div className="container"><nav className="account-breadcrumb"><Link prefetch={false} href="/">Home</Link><span>/ Prototype {kind} request</span></nav><div className="auth-composition"><header><p className="section-kicker">{copy[0]}</p><h1>{copy[1]}</h1><p>{copy[2]}</p><svg className="account-thread" aria-hidden="true" viewBox="0 0 400 120"><path d="M0 85C100 135 80-35 200 35S290 145 400 20" fill="none" stroke="currentColor" strokeWidth="18"/></svg><p className="account-disclosure">Independent competition prototype. Stored here does not mean delivered to InteractUp.</p></header><RequestForm kind={kind} selected={selected} configured={!!getSupabaseConfig()}/></div></div></main>;
}
