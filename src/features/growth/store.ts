"use client";
import { accountRecord, accountSnapshot, writeAccountRecord } from "@/features/account/channel";
import { useSyncExternalStore } from "react";
import { emptyRecord, validateRecord, validDate, type GrowthRecord, type GrowthEvent, type JourneyContext, type JourneyPlan } from "./model";
import { isAudience, isInitiative, type InitiativeId, type AudiencePreference } from "@/features/discovery/content";
import { isGoal, type GoalId } from "@/features/home/goals";

export const growthKey="interactup.growth.v1";
const changed="interactup:growth";
let memory:GrowthRecord=emptyRecord, volatile=false, problem="";
export function readGrowth(): GrowthRecord {
  if(typeof window==="undefined")return emptyRecord;
  if(accountSnapshot().mode==="account")return accountRecord()||emptyRecord;
  if(accountSnapshot().mode==="expired"||accountSnapshot().mode==="loading")return emptyRecord;
  if(volatile)return memory;
  let result=emptyRecord;
  try {
    const text=localStorage.getItem(growthKey);
    if(text){ const raw=JSON.parse(text);if(!raw||typeof raw!=="object"||raw.version!==1){problem="This local record uses an unsupported version. It has not been overwritten. Reset explicitly to start again.";return memory;}result=validateRecord(raw); }
    if(!result.legacyImported && localStorage.getItem("interactup.practice-demo.v1")==="timer-complete") {
      let context:Record<string,unknown>={};try{context=JSON.parse(localStorage.getItem("interactup.practice-context.v1")||"{}");}catch{/* Keep the proven marker without an invented context. */}
      const event:GrowthEvent={id:"practice:legacy",kind:"legacy-practice",at:null,...(isGoal(context?.goal)?{goal:context.goal}:{}),...(isAudience(context?.audience)?{audience:context.audience}:{}),...(isInitiative(context?.initiative)?{initiative:context.initiative}:{})};
      result={...result,legacyImported:true,events:result.events.some(e=>e.kind==="practice"||e.kind==="legacy-practice")?result.events:[...result.events,event]};
    }
    memory=result;return result;
  }catch{problem="Browser storage is unavailable or unreadable. Changes stay in this tab until storage works; reload may lose them.";return memory;}
}
export function growthProblem(){const account=accountSnapshot();if(account.mode!=="guest")return account.mode==="loading"||account.mode==="expired"||(account.pending&&!account.message.startsWith("Saving"))?account.message:"";readGrowth();return problem;}
function notify(){window.dispatchEvent(new Event(changed));}
function write(record:GrowthRecord){
  memory=record;
  try{localStorage.setItem(growthKey,JSON.stringify(record));volatile=false;problem="";}
  catch{volatile=true;problem="Storage could not save changes. They work in this tab only; reload may lose them.";}
  notify();
}
export function mutateGrowth(change:(record:GrowthRecord)=>GrowthRecord){
  const mode=accountSnapshot().mode;if(mode==="loading"||mode==="expired")return false;
  const before=readGrowth();
  if(mode==="guest"&&problem.startsWith("This local record")){notify();return false;}
  const next=change(before);if(next.events.length>500){problem="The local history is full (500 actions). Nothing was discarded. Review and reset your local record to start a new journal.";notify();return false;}
  if(mode==="account")return writeAccountRecord(next);
  write(next);return true;
}
export function initializeGrowth(){if(accountSnapshot().mode!=="guest")return;const record=readGrowth();if(record.legacyImported&&!problem.startsWith("This local record"))write(record);}
export function addActivity(event:GrowthEvent){return mutateGrowth(r=>r.events.some(e=>e.id===event.id)?r:{...r,events:[...r.events,event]});}
export function recordPreferenceChoices(patch:{goal?:GoalId;audience?:AudiencePreference}){
  const at=new Date().toISOString();
  if(patch.goal)addActivity({id:`direction:${patch.goal}`,kind:"direction",at,goal:patch.goal});
  if(patch.audience&&patch.audience!=="all")addActivity({id:`audience:${patch.audience}`,kind:"audience",at,audience:patch.audience});
}
export function recordPractice(session:string,context?:{goal:unknown;audience:unknown;initiative:unknown}){
  addActivity({id:`practice:${session}`,kind:"practice",at:new Date().toISOString(),...(isGoal(context?.goal)?{goal:context.goal}:{}),...(isAudience(context?.audience)?{audience:context.audience}:{}),...(isInitiative(context?.initiative)?{initiative:context.initiative}:{})});
}
export function toggleSaved(initiative:InitiativeId){
  const at=new Date().toISOString();mutateGrowth(r=>r.saved.some(item=>item.initiative===initiative)?{...r,saved:r.saved.filter(item=>item.initiative!==initiative)}:{...r,saved:[...r.saved,{initiative,at}],events:r.events.some(e=>e.id===`save:${initiative}`)?r.events:[...r.events,{id:`save:${initiative}`,kind:"save",at,initiative}]});
}
export function saveReflection(text:string,context:JourneyContext,id?:string){
  const trimmed=text.trim().slice(0,1000);if(!trimmed)return false;
  if(!id&&readGrowth().reflections.length>=20){problem="You can keep up to 20 local reflections. Delete a note before adding another.";notify();return false;}
  const at=new Date().toISOString(),reference=id||crypto.randomUUID();return mutateGrowth(r=>{
    const previous=r.reflections.find(note=>note.id===reference);if(!previous&&r.reflections.length>=20){problem="You can keep up to 20 local reflections. Delete a note before adding another.";return r;}
    return {...r,reflections:[...r.reflections.filter(note=>note.id!==reference),{id:reference,text:trimmed,createdAt:previous?.createdAt||at,updatedAt:at,goal:context.goal,audience:context.audience}],events:r.events.some(e=>e.id===`reflection:${reference}`)?r.events:[...r.events,{id:`reflection:${reference}`,kind:"reflection",at,reference,goal:context.goal,audience:context.audience}]};
  });
}
export function deleteReflection(id:string){mutateGrowth(r=>({...r,reflections:r.reflections.filter(note=>note.id!==id),events:r.events.filter(e=>!(e.kind==="reflection"&&e.reference===id))}));}
export function saveJourney(context:JourneyContext,initiative:InitiativeId|null,id=crypto.randomUUID()){const plan:JourneyPlan={id,createdAt:new Date().toISOString(),context,initiative,reports:{}};return mutateGrowth(r=>r.plan?.id===id?r:{...r,plan});}
export function reportPlanStep(step:string,complete:boolean){mutateGrowth(r=>{
  if(!r.plan||!["understand","prepare","continue"].includes(step))return r;
  const at=new Date().toISOString(),reports={...r.plan.reports};if(complete)reports[step]=at;else delete reports[step];
  const reference=`${r.plan.id}:${step}`,events=r.events.filter(e=>!(e.kind==="plan-step"&&e.reference===reference));
  if(complete)events.push({id:`report:${reference}`,kind:"plan-step",at,reference,goal:r.plan.context.goal,audience:r.plan.context.audience});
  return {...r,plan:{...r.plan,reports},events};
});}
export function resetGrowth(){if(accountSnapshot().mode==="account"){writeAccountRecord({...emptyRecord,legacyImported:true});return;}if(accountSnapshot().mode!=="guest")return;problem="";volatile=false;memory=emptyRecord;for(const key of [growthKey,"interactup.practice-demo.v1","interactup.practice-context.v1"])try{localStorage.removeItem(key);}catch{/* Also replace with an empty in-tab record. */}write({...emptyRecord,legacyImported:true});window.dispatchEvent(new Event("interactup:practice-demo"));}
export function clearPracticeEvents(){mutateGrowth(r=>({...r,legacyImported:true,events:r.events.filter(e=>e.kind!=="practice"&&e.kind!=="legacy-practice")}));}
function subscribe(callback:()=>void){window.addEventListener(changed,callback);window.addEventListener("storage",callback);return()=>{window.removeEventListener(changed,callback);window.removeEventListener("storage",callback);};}
export function useGrowth(){const raw=useSyncExternalStore(subscribe,()=>JSON.stringify(readGrowth()),()=>JSON.stringify(emptyRecord));return JSON.parse(raw) as GrowthRecord;}
export function useGrowthProblem(){return useSyncExternalStore(subscribe,growthProblem,()=>"");}
export function eventDate(date:string|null){return date&&validDate(date)?new Date(date).toLocaleString(undefined,{dateStyle:"medium",timeStyle:"short"}):"Earlier completion; date not recorded";}
