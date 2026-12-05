import { isAudience, isInitiative, type AudiencePreference, type InitiativeId, programmeTypes } from "@/features/discovery/content";
import { isGoal, type GoalId } from "@/features/home/goals";

export type GrowthEventKind = "direction" | "audience" | "review" | "practice" | "legacy-practice" | "reflection" | "save" | "plan-step";
export type GrowthEvent = { id: string; kind: GrowthEventKind; at: string | null; goal?: GoalId; audience?: AudiencePreference; initiative?: InitiativeId; reference?: string };
export type Reflection = { id: string; text: string; createdAt: string; updatedAt: string; goal: GoalId; audience: AudiencePreference };
export type JourneyContext = { goal: GoalId; audience: AudiencePreference; filter: GoalId | "all"; initiative: InitiativeId | null; q: string; type: string; view: string; interests: GoalId[] };
export type JourneyPlan = { id: string; createdAt: string; context: JourneyContext; initiative: InitiativeId | null; reports: Record<string,string> };
export type GrowthRecord = { version: 1; legacyImported: boolean; events: GrowthEvent[]; saved: { initiative: InitiativeId; at: string }[]; reflections: Reflection[]; plan: JourneyPlan | null };
export const emptyRecord: GrowthRecord = { version: 1, legacyImported: false, events: [], saved: [], reflections: [], plan: null };
export const eventKinds: GrowthEventKind[] = ["direction","audience","review","practice","legacy-practice","reflection","save","plan-step"];
const object = (v: unknown): Record<string, unknown> => v !== null && typeof v === "object" && !Array.isArray(v) ? v as Record<string,unknown> : {};
const identifier = (v: unknown): v is string => typeof v === "string" && /^[a-zA-Z0-9:_-]{1,100}$/.test(v);
export const validDate = (v: unknown): v is string => typeof v === "string" && /^\d{4}-\d\d-\d\dT/.test(v) && Number.isFinite(Date.parse(v));
export function validatedContext(raw: unknown): JourneyContext {
  const v=object(raw);
  return { goal:isGoal(v.goal)?v.goal:"confidence", audience:isAudience(v.audience)?v.audience:"all", filter:isGoal(v.filter)?v.filter:"all", initiative:isInitiative(v.initiative)?v.initiative:null, q:typeof v.q==="string"?v.q.replace(/[\u0000-\u001f\u007f]/g,"").slice(0,80):"", type:programmeTypes.some(t=>t.id===v.type)?String(v.type):"all", view:v.view==="directory"||v.view==="immersive"?v.view:"auto", interests:Array.isArray(v.interests)?[...new Set(v.interests.filter(isGoal))].slice(0,3):[] };
}
export function validateRecord(raw: unknown): GrowthRecord {
  const v=object(raw), events: GrowthEvent[]=[], saved: GrowthRecord["saved"]=[], reflections: Reflection[]=[];
  if(Array.isArray(v.events)) for(const item of v.events.slice(0,500)) {
    const e=object(item);
    if(!identifier(e.id)||!eventKinds.includes(e.kind as GrowthEventKind)||(!validDate(e.at)&&!(e.kind==="legacy-practice"&&e.at===null))||events.some(x=>x.id===e.id))continue;
    const kind=e.kind as GrowthEventKind;
    if((kind==="direction"&&!isGoal(e.goal))||(kind==="audience"&&!isAudience(e.audience))||((kind==="review"||kind==="save")&&!isInitiative(e.initiative))||((kind==="reflection"||kind==="plan-step")&&!identifier(e.reference)))continue;
    events.push({id:e.id,kind,at:e.at as string|null,...(isGoal(e.goal)?{goal:e.goal}:{}),...(isAudience(e.audience)?{audience:e.audience}:{}),...(isInitiative(e.initiative)?{initiative:e.initiative}:{}),...(identifier(e.reference)?{reference:e.reference}:{})});
  }
  if(Array.isArray(v.saved))for(const item of v.saved){const e=object(item);if(isInitiative(e.initiative)&&validDate(e.at)&&!saved.some(x=>x.initiative===e.initiative))saved.push({initiative:e.initiative,at:e.at});}
  if(Array.isArray(v.reflections))for(const item of v.reflections.slice(0,20)){const e=object(item);if(identifier(e.id)&&typeof e.text==="string"&&e.text.trim()&&validDate(e.createdAt)&&validDate(e.updatedAt)&&!reflections.some(x=>x.id===e.id))reflections.push({id:e.id,text:e.text.slice(0,1000),createdAt:e.createdAt,updatedAt:e.updatedAt,goal:isGoal(e.goal)?e.goal:"confidence",audience:isAudience(e.audience)?e.audience:"all"});}
  const p=object(v.plan);let plan: JourneyPlan|null=null;
  if(identifier(p.id)&&validDate(p.createdAt)) { const reports: Record<string,string>={};for(const [key,date] of Object.entries(object(p.reports)))if(["understand","prepare","continue"].includes(key)&&validDate(date))reports[key]=date;plan={id:p.id,createdAt:p.createdAt,context:validatedContext(p.context),initiative:isInitiative(p.initiative)?p.initiative:null,reports}; }
  return {version:1,legacyImported:v.legacyImported===true,events,saved,reflections,plan};
}
