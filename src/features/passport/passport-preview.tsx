"use client";
import { ContextLink } from "@/components/navigation/context-link";
import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { passportExamples, practicePrompts, initiatives } from "@/features/discovery/content";
import { useGoal } from "@/hooks/use-goal";
import { goals } from "@/features/home/goals";
import { clearLocalPractice, useLocalPractice, usePracticeContext } from "./local-activity";
import { TransitionPanel } from "@/components/ui/transition-panel";
export function PassportPreview() {
    const [step, setStep] = useState(0), [goal] = useGoal();
    const completed = useLocalPractice();
    const context = usePracticeContext();
    return <section id="passport" tabIndex={-1} className="passport-section section-pad" data-surface="light" aria-labelledby="passport-title">
    <div className="container passport-layout">
      <div className="passport-intro"><p className="section-kicker">05 / A LITTLE FURTHER, EACH TIME</p><h2 id="passport-title">Become more.<br /><span>One experience<br />at a time.</span></h2><p>Your browser-local Growth Passport now connects saved paths, practice and reflection. This illustrative homepage preview retains the original local demo marker.</p><ContextLink className="editorial-link" href="/passport">Open the full local Passport <ArrowUpRight size={18} aria-hidden="true"/></ContextLink><div className="passport-step-controls" role="group" aria-label="Preview Passport steps">{passportExamples.map((item, index) => <button key={item.title} aria-pressed={step === index} onClick={() => setStep(index)}><span>0{index + 1}</span>{item.title}<ArrowUpRight size={18} aria-hidden="true"/></button>)}</div></div>
      <div className="passport-sheet"><div className="passport-sheet-top"><span>INTERACTUP UNIVERSE</span><span>PREVIEW / 001</span></div><p className="passport-wordmark">Growth<br />Passport<span aria-hidden="true">↗</span></p><div className="passport-direction"><span>YOUR SELECTED DIRECTION</span><strong>{goals.find(item => item.id === goal)?.title}</strong></div>
        <TransitionPanel identity={String(step)} className="passport-step-detail"><p className="section-kicker">{passportExamples[step].label}</p><h3>{passportExamples[step].title}</h3><p>{passportExamples[step].description}</p></TransitionPanel>
        <div className={`local-milestone ${completed ? "is-complete" : ""}`} role="status"><span className="milestone-symbol" aria-hidden="true">{completed ? <Check size={23}/> : "○"}</span><div><strong>{completed ? "30-second timer finished" : "Your first local demo milestone"}</strong><p>{completed ? "Completed in this browser. A timer completion, not a measured skill or official certificate." : "No completed timer in this browser yet. Try the speaking prompt to unlock this demonstration."}</p></div></div>
        <TransitionPanel identity={completed ? "finished" : "not-yet"} className="milestone-context">{completed && context && <p>Practised: <strong>{goals.find(item => item.id === context.goal)?.short}</strong> · {practicePrompts.find(item => item.id === context.prompt)?.title || "Speaking prompt"}{context.initiative && ` · Following ${initiatives.find(item => item.id === context.initiative)?.name}`}</p>}</TransitionPanel><div className="passport-sheet-bottom"><a className="editorial-link" href="#practice">{completed ? "Try another prompt" : "Try the practice"}<ArrowUpRight size={18} aria-hidden="true"/></a>{completed && <button onClick={clearLocalPractice}>Clear demo milestone</button>}</div>
        {completed && <p className="demo-clear-note">Clearing the demo milestone also clears local timer-session history. Other saved paths, notes and plans stay.</p>}<p className="passport-disclosure">Illustrative product preview + local demo activity. No account, official credits, certificate or tracked skill progression. A complete authenticated Passport is planned for a later phase.</p>
      </div>
    </div>
  </section>;
}
