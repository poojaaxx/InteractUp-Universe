"use client";

import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import type { GoalId } from "./goals";
import { goals } from "./goals";
import { WeavePoster } from "./weave-poster";

const Scene = dynamic(() => import("@/components/three/living-weave-scene"), { ssr: false });

class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

function subscribeVisibility(callback: () => void) {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

export function LivingWeave({ selected }: { selected: GoalId }) {
  const eligible = useMediaQuery("(min-width: 1100px) and (prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)");
  const visible = useSyncExternalStore(subscribeVisibility, () => document.visibilityState === "visible", () => false);
  const stage = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [supported, setSupported] = useState(false);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [staticView, setStaticView] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const onDispose = useCallback(() => setReady(false), []);
  const onFailure = useCallback(() => { setFailed(true); setReady(false); }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.05 });
    if (stage.current) observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!eligible) return;
    let cancelled = false;
    const timer = window.setTimeout(() => {
      const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
      if (connection?.saveData) return;
      const canvas = document.createElement("canvas");
      try {
        const context = canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: true });
        if (!cancelled) setSupported(Boolean(context));
        context?.getExtension("WEBGL_lose_context")?.loseContext();
      } catch {
        if (!cancelled) setSupported(false);
      }
    }, 350);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [eligible]);

  const active = eligible && visible && inView && supported && !staticView && !failed;
  const current = goals.find((goal) => goal.id === selected)!;
  return <div className="weave-composition">
    <div className="art-caption"><span className="art-caption-rule" />THREE PATHS.<br /><span>MORE POSSIBILITIES.</span></div>
    <div ref={stage} className="weave-stage" data-scene-state={active && ready ? "interactive" : "static"} data-selected-goal={selected} aria-hidden="true">
      <div className={`weave-poster-layer ${active && ready ? "is-hidden" : ""}`}><WeavePoster selected={selected} /></div>
      {active && <SceneBoundary onFailure={onFailure}><Scene selected={selected} onReady={onReady} onFailure={onFailure} onDispose={onDispose} /></SceneBoundary>}
    </div>
    <div className="art-footnote"><span className="art-goal"><span className="status-dot" />{current.number} / {current.short}</span><span className="art-footnote-copy">A change in perspective.<br />A place to begin.</span></div>
    {eligible && supported && !failed && <button className="art-view-toggle" onClick={() => { setStaticView(!staticView); setReady(false); }}>{staticView ? "Use interactive artwork" : "Use static artwork"}</button>}
    {failed && <span className="art-view-toggle">Static artwork · interactive view unavailable</span>}
  </div>;
}
