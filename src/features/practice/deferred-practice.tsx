"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
const Controls = dynamic(() => import("./practice-controls"), { loading: () => <p className="practice-loading" role="status">Preparing your practice controls…</p> });
export function DeferredPractice() {
  const root = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setReady(true); observer.disconnect(); } }, { rootMargin: "450px" });
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);
  return <div ref={root} className="practice-island">{ready ? <Controls/> : <div className="practice-loading"><p>A small space to try your voice.</p><button className="editorial-link" onClick={() => setReady(true)}>Load practice controls <span aria-hidden="true">↗</span></button></div>}</div>;
}
