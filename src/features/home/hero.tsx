"use client";

import { ArrowDownRight, ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDestination } from "@/components/navigation/experience-provider";
import { useGoal } from "@/hooks/use-goal";
import { goals } from "./goals";
import { LivingWeave } from "./living-weave";

export function Hero() {
  const [selected, selectGoal] = useGoal();
  const openDestination = useDestination();
  const goal = goals.find((item) => item.id === selected)!;
  return <main id="main-content" tabIndex={-1}>
    <section className="hero" aria-labelledby="hero-title" data-surface="dark">
      <div className="container">
        <div className="hero-main">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow"><span />GROW INTO WHAT’S NEXT</p>
            <h1 id="hero-title"><span>Your potential.</span><span>Beyond limits<span className="hero-period">.</span></span></h1>
            <p className="hero-description">Discover communities, build your skills and connect with people who turn ambition into action.</p>
            <div className="hero-actions"><Button onClick={() => openDestination("explore")} aria-haspopup="dialog">Explore opportunities <ArrowUpRight size={21} aria-hidden="true" /></Button><span className="availability-note">Discovery is on its way.</span></div>
            <p className="hero-context" aria-live="polite" aria-atomic="true">{goal.context}</p>
          </div>
          <LivingWeave selected={selected} />
        </div>
        <fieldset className="goal-selector" id="goals">
          <legend>WHERE DO YOU WANT TO GROW?</legend>
          <div className="goal-options">{goals.map((item) => <label key={item.id} className="goal-option">
            <input className="sr-only goal-input" type="radio" name="growth-goal" value={item.id} aria-label={item.title} aria-describedby={`description-${item.id}`} checked={selected === item.id} onClick={() => { if (selected === item.id) selectGoal(item.id); }} onChange={() => selectGoal(item.id)} />
            <span className="goal-content"><span className="goal-number">{item.number}</span><span className="goal-text"><span className="goal-title">{item.title}</span><span className="goal-description" id={`description-${item.id}`}>{item.description}</span></span>{selected === item.id ? <Check className="goal-arrow" size={22} aria-hidden="true" /> : <ArrowUpRight className="goal-arrow" size={22} aria-hidden="true" />}</span>
          </label>)}</div>
        </fieldset>
        <p className="goal-detail">{goal.description}</p>
        <div className="hero-colophon"><span>AN INTERACTUP REDESIGN CONCEPT</span><span>DIFFERENT PATHS. ONE CONNECTED UNIVERSE. <ArrowDownRight size={16} aria-hidden="true" /></span></div>
      </div>
    </section>
  </main>;
}
