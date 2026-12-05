import type { GrowthRecord, JourneyPlan, JourneyContext } from "./model";
import { matchingInitiatives, recommendationReason } from "@/features/constellation/catalogue";
import { constellationQuery, type ConstellationState } from "@/features/constellation/model";
import { audienceRoutes } from "@/features/discovery/audience-routes";
import type { Initiative, InitiativeId } from "@/features/discovery/content";

export function recommendations(context:JourneyContext,data:GrowthRecord){
  // Preserve the shared hard constraints and primary goal ranking. Interests,
  // saved intent and prior review break only equal-goal ties, never invent matches.
  return matchingInitiatives(context as ConstellationState).filter(item=>!context.interests.length||context.interests.some(goal=>item.discovery.goals.includes(goal))).sort((a,b)=>{
    const score=(item:Initiative)=>Number(item.discovery.goals.includes(context.goal))*100+context.interests.filter(g=>item.discovery.goals.includes(g)).length*10+Number(data.saved.some(s=>s.initiative===item.id))*2-Number(data.events.some(e=>e.kind==="review"&&e.initiative===item.id));
    return score(b)-score(a);
  });
}
export function growthReason(item:Initiative,context:JourneyContext,data:GrowthRecord){return `${recommendationReason(item,context as ConstellationState)}${context.interests.length?" Shares a selected interest.":""}${data.saved.some(s=>s.initiative===item.id)?" Already saved in this browser.":""}${data.events.some(e=>e.kind==="review"&&e.initiative===item.id)?" You marked this information reviewed.":""}`;}
export function discoveryUrl(context:JourneyContext,initiative:InitiativeId|null){return `/constellation?${constellationQuery({...context,initiative} as ConstellationState)}`;}
export type JourneyStep={id:string;title:string;requirement:string;href:string;action:string;reported:boolean;done:boolean;date:string|null};
export function journeySteps(plan:JourneyPlan,data:GrowthRecord):JourneyStep[]{
  const context=plan.context,organization=context.audience==="companies"||context.audience==="institutions";
  const shared=constellationQuery(context as ConstellationState).toString();
  if(organization){const path=audienceRoutes[context.audience as "companies"|"institutions"];
    return [
      {id:"understand",title:"Understand the context",requirement:"Read the source-described information. Mark reviewed yourself; a page visit does not complete it.",href:`${path}?${shared}`,action:"Read the audience guide",reported:true,done:!!plan.reports.understand,date:plan.reports.understand||null},
      {id:"prepare",title:"Prepare a useful question",requirement:"Identify your objective, intended audience and questions about suitable current formats. Self-reported preparation only.",href:`${path}?${shared}#audience-journey`,action:"Explore preparation guidance",reported:true,done:!!plan.reports.prepare,date:plan.reports.prepare||null},
      {id:"continue",title:"Choose your next conversation",requirement:"Decide whether to follow an official contact or keep researching. Self-reported decision; no enquiry delivery is verified.",href:context.audience==="institutions"?"https://www.interactup.in/immersion.html":"https://wa.me/918383848516",action:"Open the official pathway",reported:true,done:!!plan.reports.continue,date:plan.reports.continue||null},
    ];
  }
  const review=data.events.find(e=>e.kind==="review"&&e.initiative===plan.initiative),practice=data.events.find(e=>(e.kind==="practice"||e.kind==="legacy-practice")&&e.goal===context.goal),reflection=data.reflections.find(e=>e.goal===context.goal);
  return [
    {id:"discover",title:"Understand a possibility",requirement:plan.initiative?"Read the selected reference and explicitly mark its information reviewed. This is self-reported understanding, not participation.":"No matching initiative was available. Revise your explicit filters before saving an initiative-based plan.",href:discoveryUrl(context,plan.initiative),action:"Explore the selected reference",reported:false,done:!!review,date:review?.at||null},
    {id:"try",title:"Try an explanation",requirement:"Complete the existing 30-second timer for this goal. Untimed practice is available but does not verify timer completion.",href:`/?${shared}#practice`,action:"Try the speaking practice",reported:false,done:!!practice,date:practice?.at||null},
    {id:"reflect",title:"Keep a useful thought",requirement:"Explicitly save one browser-local reflection for this goal. Notes are not encrypted or suitable for sensitive information.",href:"/passport#reflections",action:"Write a local reflection",reported:false,done:!!reflection,date:reflection?.createdAt||null},
    {id:"continue",title:"Choose what comes next",requirement:"Decide what you will explore or ask next. Mark or reverse this self-reported decision; it does not prove skill improvement.",href:discoveryUrl(context,plan.initiative),action:"Continue discovery",reported:true,done:!!plan.reports.continue,date:plan.reports.continue||null},
  ];
}
