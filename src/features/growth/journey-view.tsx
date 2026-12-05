"use client";
import { useAccountMode } from "@/features/account/channel";
import Link from "next/link";
import { Check, ArrowUpRight } from "lucide-react";
import { journeySteps } from "./journeys";
import { reportPlanStep, eventDate } from "./store";
import type { GrowthRecord, JourneyPlan } from "./model";
export function JourneyView({plan,data,editable=false}:{plan:JourneyPlan;data:GrowthRecord;editable?:boolean}){
  const account=useAccountMode().mode==="account";
  const steps=journeySteps(plan,data),next=steps.find(s=>!s.done);
  return <div className="growth-roadmap"><p className="growth-roadmap-status" role="status">{steps.filter(s=>s.done).length} of {steps.length} defined steps complete. {next?`Next: ${next.title}.`:"All defined steps complete. These are local actions, including self-reports, not proof of skill."}</p><ol>{steps.map((step,index)=><li key={step.id} data-complete={step.done} data-current={next?.id===step.id}><span className="roadmap-stop" aria-hidden="true">{step.done?<Check size={18}/>:String(index+1).padStart(2,"0")}</span><div><span className="section-kicker">{step.done?(account?"REQUIREMENT MET":"COMPLETED LOCALLY"):next?.id===step.id?"YOUR NEXT STEP":"OPEN STEP"}{step.reported?" / SELF-REPORTED":""}</span><h3>{step.title}</h3><p>{account?step.requirement.replace("browser-local reflection","account reflection").replace("Notes are not encrypted","Notes are not end-to-end encrypted"):step.requirement}</p>{step.done&&<p className="completion-date">{eventDate(step.date)}</p>}<Link prefetch={false} className="editorial-link" href={step.href} {...(step.href.startsWith("https:")?{target:"_blank",rel:"noreferrer"}:{})}>{account?step.action.replace("local reflection","account reflection"):step.action}<ArrowUpRight size={17} aria-hidden="true"/>{step.href.startsWith("https:")&&<span className="sr-only">, opens a new tab</span>}</Link>{editable&&step.reported&&<button className="growth-report" aria-pressed={step.done} onClick={()=>reportPlanStep(step.id,!step.done)}>{step.done?"Reverse my completion report":"Mark done myself"}</button>}</div></li>)}</ol></div>;
}
