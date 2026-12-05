import type { GrowthRecord } from "./model";
import { journeySteps } from "./journeys";
export function milestones(data:GrowthRecord){
  const first=(kind:string)=>data.events.find(e=>e.kind===kind);
  const voice=data.events.find(e=>e.kind==="practice"||e.kind==="legacy-practice");
  const reflection=data.reflections.length?first("reflection"):undefined;
  const steps=data.plan?journeySteps(data.plan,data):[],complete=steps.length>0&&steps.every(s=>s.done);
  return [
    {id:"direction",title:"First Direction",requirement:"Explicitly choose a shared development goal.",done:!!first("direction"),date:first("direction")?.at||null,href:"/navigator"},
    {id:"discovery",title:"First Discovery",requirement:"Mark an initiative's source information reviewed yourself. Not verified participation.",done:!!first("review"),date:first("review")?.at||null,href:"/constellation"},
    {id:"voice",title:"First Voice",requirement:"Finish the original 30-second practice timer. No recording or skill score.",done:!!voice,date:voice?.at||null,href:"/#practice"},
    {id:"reflection",title:"Thoughtful Step",requirement:"Explicitly save and keep a local reflection. Deleting all reflections locks this again.",done:!!reflection,date:reflection?.at||null,href:"/passport#reflections"},
    {id:"chapter",title:"Next Chapter",requirement:"Complete every defined step in your saved editorial plan. Some steps are self-reported and reversible.",done:complete,date:complete?[...steps.map(s=>s.date).filter((d):d is string=>!!d)].sort().at(-1)||null:null,href:"/passport#saved-journey"},
  ];
}
