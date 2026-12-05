"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play, RotateCcw } from "lucide-react";
import { practicePrompts } from "@/features/discovery/content";
import { finishLocalPractice, type PracticeContext } from "@/features/passport/local-activity";
import { useGoal } from "@/hooks/use-goal";
import { readPreferences } from "@/features/discovery/preferences";
import { goals } from "@/features/home/goals";
import { focusSection } from "@/components/navigation/experience-provider";
import { TransitionPanel } from "@/components/ui/transition-panel";
type TimerState = "ready" | "running" | "paused" | "complete";
export default function PracticeControls() {
    const [goal] = useGoal();
    const recommended = goal === "ideas" ? "what-if" : goal === "connections" ? "better-question" : "small-step";
    const [chosenPrompt, setPrompt] = useState<string | null>(null);
    const prompt = chosenPrompt || recommended;
    const [state, setState] = useState<TimerState>("ready");
    const [remaining, setRemaining] = useState(30000);
    const deadline = useRef(0);
    const session = useRef("");
    const practiceContext = useRef<PracticeContext | undefined>(undefined);
    const current = practicePrompts.find(item => item.id === prompt)!;
    useEffect(() => {
        if (state !== "running")
            return;
        function tick() {
            const value = Math.max(0, deadline.current - performance.now());
            setRemaining(value);
            if (value === 0) {
                setState("complete");
                finishLocalPractice(practiceContext.current, session.current);
            }
        }
        function visibility() {
            if (document.visibilityState === "hidden") {
                setRemaining(Math.max(0, deadline.current - performance.now()));
                setState("paused");
            }
        }
        const interval = window.setInterval(tick, 200);
        document.addEventListener("visibilitychange", visibility);
        return () => { clearInterval(interval); document.removeEventListener("visibilitychange", visibility); };
    }, [state]);
    function start() {
        if (state !== "paused") {
            setPrompt(prompt);
            session.current = crypto.randomUUID();
            practiceContext.current = { ...readPreferences(), prompt };
        }
        const duration = state === "complete" ? 30000 : remaining;
        setRemaining(duration);
        deadline.current = performance.now() + duration;
        setState("running");
    }
    function reset() { setState("ready"); setRemaining(30000); }
    function pause() { setRemaining(Math.max(0, deadline.current - performance.now())); setState("paused"); }
    return <div className="practice-controls" data-timer-state={state}>
    <p className="practice-recommendation">Suggested for {goals.find(item => item.id === goal)?.short.toLowerCase()}: {practicePrompts.find(item => item.id === recommended)?.title}. Your own prompt choice stays in place.</p>
    <label className="prompt-label">Choose a prompt<select value={prompt} onChange={event => { setPrompt(event.target.value); reset(); }} disabled={state === "running"}>{practicePrompts.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label>
    <p className="practice-prompt">{current.text}</p>
    <div className="timer-display"><span role="timer" aria-label="Practice time remaining" aria-live="off">00:{String(Math.ceil(remaining / 1000)).padStart(2, "0")}</span><span>SECONDS<br />TO BEGIN</span></div>
    <div className="timer-track" aria-hidden="true"><span style={{ width: `${(1 - remaining / 30000) * 100}%` }}/></div>
    <div className="practice-actions">
      {state === "running" ? <button className="button button--primary" onClick={pause}><Pause size={18} aria-hidden="true"/>Pause practice</button> : <button className="button button--primary" onClick={start}><Play size={18} aria-hidden="true"/>{state === "paused" ? "Resume practice" : state === "complete" ? "Practise again" : "Start 30 seconds"}</button>}
      <button className="practice-reset" onClick={reset}><RotateCcw size={17} aria-hidden="true"/>Reset timer</button>
    </div>
    <p className="practice-status" role="status">{state === "complete" ? "Practice timer finished. A local demo milestone is now available in your Passport preview." : state === "running" ? "Your time is running. Speak, think or simply try a first sentence." : state === "paused" ? "Paused. Take your time; resume when you are ready." : "No microphone. No recording. No speech score. Just a place to try."}</p>
    <details className="reflection"><summary>Prefer to practise untimed or reflect?</summary><p>Leave the timer off and use the prompt at your own pace. Afterwards: what felt easier, and what might you try next?</p><label>One thought to take with you<textarea rows={2} maxLength={500} placeholder="Optional. This note is not saved or sent."/></label></details>
    {state === "complete" && <TransitionPanel identity="practice-complete" className="practice-completion"><span className="completion-thread" aria-hidden="true"/><button className="editorial-link" onClick={() => focusSection("passport")}>See the local demo milestone <ArrowUpRight size={18} aria-hidden="true"/></button></TransitionPanel>}
  </div>;
}
