"use client";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { RotateCcw, ScanLine } from "lucide-react";
import { initiatives, initiativeRelationship, programmeTypes, type Initiative, type InitiativeId } from "@/features/discovery/content";
import { InitiativeArt } from "@/features/discovery/initiative-art";
import { goals, type GoalId } from "@/features/home/goals";

const positions: Record<InitiativeId, [number, number]> = { fluency: [18, 26], connect: [73, 18], nutrients: [41, 53], launchpad: [79, 57], immersion: [43, 83] };
function ribbon(a: [number, number], b: [number, number], bend: number) {
  const [x1,y1] = [a[0]*10,a[1]*7], [x2,y2] = [b[0]*10,b[1]*7];
  const mid = (y1+y2)/2;
  return { face: `M${x1} ${y1-8}C${x1+bend} ${mid-90} ${x2-bend} ${mid+90} ${x2} ${y2-8}L${x2} ${y2+8}C${x2-bend} ${mid+106} ${x1+bend} ${mid-74} ${x1} ${y1+8}Z`, line: `M${x1} ${y1}C${x1+bend} ${mid-82} ${x2-bend} ${mid+98} ${x2} ${y2}` };
}
export function WovenLandscape({ records, selected, goal, onSelect }: { records: Initiative[]; selected: InitiativeId | null; goal: GoalId; onSelect: (id: InitiativeId) => void }) {
  const [emphasis, setEmphasis] = useState<InitiativeId | null>(null), [neighborhood, setNeighborhood] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const uid = useId().replaceAll(":", "");
  const current = initiatives.find(item => item.id === (emphasis || selected));
  const related = (item: Initiative) => !current || item.id === current.id || initiativeRelationship(current, item).length > 0;
  useEffect(() => {
    const element = root.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let disposed = false, cancel: (() => void) | undefined;
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const { animate } = await import("motion/mini");
      if (disposed || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const animation = animate(element, { transform: ["translateY(10px)", "translateY(0px)"], opacity: [.65,1] }, { duration: .42, ease: "easeOut" });
      cancel = () => animation.cancel();
    });
    observer.observe(element);
    return () => { disposed = true; observer.disconnect(); cancel?.(); };
  }, []);
  return <div className="woven-landscape" data-goal={goal} data-neighborhood={neighborhood} data-renderer="svg-html">
    <div className="landscape-toolbar"><span>THE WOVEN LANDSCAPE</span><div><button aria-pressed={neighborhood} disabled={!selected} onClick={() => setNeighborhood(value => !value)}><ScanLine size={16} aria-hidden="true"/>Focus related paths</button><button onClick={() => { setNeighborhood(false); setEmphasis(null); }}><RotateCcw size={16} aria-hidden="true"/>Reset view</button></div></div>
    <div ref={root} className="loom-enter">
      <div className="landscape-stage" role="group" aria-label="Constellation initiative controls" data-single={records.length === 1}>
        <svg className="woven-paths" viewBox="0 0 1000 700" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id={`${uid}-ribbon`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="var(--path-start)"/><stop offset=".5" stopColor="var(--path-mid)"/><stop offset="1" stopColor="var(--path-end)"/></linearGradient></defs>
          {records.flatMap((a,i) => records.slice(i+1).map((b,j) => {
            const tags = initiativeRelationship(a,b);
            if (!tags.length) return null;
            const active = current ? current.id === a.id || current.id === b.id : tags.includes(goal);
            const geometry = ribbon(records.length === 1 ? [50,50] : positions[a.id], positions[b.id], (i+j)%2 ? 180 : -140);
            const mobilePoint = (item: Initiative): [number,number] => { const index = initiatives.findIndex(record => record.id === item.id); return [index%2 ? 72 : 28,16+index*17]; };
            const mobile = ribbon(mobilePoint(a),mobilePoint(b),(i+j)%2 ? 180 : -140);
            return <g key={`${a.id}-${b.id}`} className="woven-connection" data-active={active} data-from={a.id} data-to={b.id}>{[[geometry,"desktop-ribbon"],[mobile,"mobile-ribbon"]].map(([shape,className]) => { const path = shape as typeof geometry; return <g key={className as string} className={className as string}><path className="ribbon-shadow" d={path.face}/><path className="ribbon-face" fill={`url(#${uid}-ribbon)`} d={path.face}/><path className="ribbon-seam" d={path.line}/></g>; })}</g>;
          }))}
          {records.length === 1 && <path className="single-path" d="M-60 620C90 680 120 150 500 350S820 130 1060 70"/>}
        </svg>
        <div className="landscape-goals" aria-hidden="true">{goals.map(item => <span key={item.id} data-current={goal === item.id}>{item.number} / {item.short}</span>)}</div>
        {records.map(item => {
          const [x,y] = records.length === 1 ? [50,50] : positions[item.id];
          const index = initiatives.findIndex(record => record.id === item.id);
          return <button id={`map-node-${item.id}`} key={item.id} className={`constellation-node constellation-node--${item.art}`} data-initiative={item.id} data-related={related(item)} data-recommended={item.discovery.goals.includes(goal)} style={{ "--node-x": `${x}%`, "--node-y": `${y}%`, "--mobile-x": `${index%2 ? 72 : 28}%`, "--mobile-y": `${16+index*17}%` } as CSSProperties} aria-pressed={selected === item.id} aria-controls="initiative-detail" onClick={() => onSelect(item.id)} onPointerEnter={() => setEmphasis(item.id)} onPointerLeave={() => setEmphasis(null)} onFocus={() => setEmphasis(item.id)} onBlur={() => setEmphasis(null)}>
            <span className="node-art" aria-hidden="true"><InitiativeArt kind={item.art}/></span><span className="constellation-node-index">0{index+1} <span>{item.discovery.goals.includes(goal) ? "FOR YOUR DIRECTION" : "EXPLORE A POSSIBILITY"}</span></span><strong>{item.name}</strong><span className="constellation-node-type">{programmeTypes.find(type => type.id === item.catalogue.type)?.label}{selected === item.id && " · Selected"}</span>
          </button>;
        })}
        {!current && records.length > 1 && <p className="landscape-invitation">A shared interest.<br/><em>A different way forward.</em></p>}
      </div>
    </div>
    <p className="landscape-legend"><span aria-hidden="true"/> Paths connect references with shared editorial development goals. They do not represent partnerships, members or real social connections.</p>
  </div>;
}
