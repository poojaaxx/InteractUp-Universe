"use client";
import { type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { initiatives, type InitiativeId } from "./content";
import { useGoal } from "@/hooks/use-goal";
import { useAudience } from "@/hooks/use-audience";
import { goals } from "@/features/home/goals";
import { TransitionPanel } from "@/components/ui/transition-panel";
import { focusSection } from "@/components/navigation/experience-provider";
import { useDiscovery } from "@/hooks/use-discovery";
import { updatePreferences } from "./preferences";
import { ContextLink } from "@/components/navigation/context-link";
const positions = [{ x: 21, y: 20 }, { x: 72, y: 16 }, { x: 47, y: 49 }, { x: 20, y: 80 }, { x: 78, y: 79 }];
export function EcosystemPreview() {
    const { initiative } = useDiscovery();
    const selected = initiative || "fluency";
    const [goal] = useGoal(), [audience] = useAudience();
    function setSelected(id: InitiativeId, moveFocus = false) {
      updatePreferences({ initiative: id });
      if (moveFocus) document.getElementById(`node-${id}`)?.focus({ preventScroll: true });
    }
    const current = initiatives.find(item => item.id === selected)!;
    const related = initiatives.filter(item => item.id !== selected && item.discovery.goals.some(tag => current.discovery.goals.includes(tag)));
    const audienceFits = audience === "all" || current.discovery.audiences.includes(audience);
    return <section id="ecosystem" tabIndex={-1} className="ecosystem-section section-pad" aria-labelledby="ecosystem-title">
    <div className="container">
      <div className="section-intro"><p className="section-kicker">02 / THE BIGGER PICTURE</p><h2 id="ecosystem-title">Everything<br /><span className="indent-line">is connected.</span></h2><p>A little expression. A new perspective.<br />One interest can lead to another.</p></div>
      <div className="ecosystem-layout">
        <div className="network-map" role="group" aria-label="Explore initiative connections">
          <svg className="network-lines" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
            {initiatives.flatMap((a, i) => initiatives.slice(i + 1).map((b, offset) => {
            const j = i + offset + 1;
            if (!a.discovery.goals.some(tag => b.discovery.goals.includes(tag)))
                return null;
            const active = a.id === selected || b.id === selected;
            return <path key={`${a.id}-${b.id}`} data-connected={active} d={`M${positions[i].x * 10} ${positions[i].y * 5}Q500 250 ${positions[j].x * 10} ${positions[j].y * 5}`}/>;
        }))}
          </svg>
          {initiatives.map((item, index) => <button className="network-node" id={`node-${item.id}`} key={item.id} style={{ "--node-x": `${positions[index].x}%`, "--node-y": `${positions[index].y}%` } as CSSProperties} onClick={() => setSelected(item.id)} aria-pressed={selected === item.id} aria-controls="ecosystem-detail"><span className="node-index">0{index + 1} <span aria-hidden="true">{selected === item.id ? "●" : "+"}</span></span><strong>{item.name}</strong><span>{item.discovery.goals.map(id => goals.find(item => item.id === id)?.short).join(" / ")}</span></button>)}
        </div>
        <div id="ecosystem-detail" className="ecosystem-detail"><TransitionPanel identity={selected}>
          <p className="section-kicker" role="status">Selected path: {current.name}</p><h3>{current.name}</h3><p>{current.summary}</p>
          <p className="relation-note">{current.discovery.goals.includes(goal) ? `Shares your direction: ${goals.find(item => item.id === goal)?.title}.` : "A different direction to consider."} {!audienceFits && "This may sit outside your selected audience; you can still explore it."}</p>
          <div className="related-paths"><span>Shared editorial goals with</span>{related.map(item => <button key={item.id} onClick={() => setSelected(item.id, true)}>{item.name} <span aria-hidden="true">↗</span></button>)}</div>
          <button className="editorial-link" onClick={() => { updatePreferences({ initiative: current.id }); focusSection("opportunities"); }}>Explore these paths <ArrowUpRight size={20} aria-hidden="true"/></button>
        <ContextLink href="/constellation" className="editorial-link constellation-entrance">Open in Constellation <ArrowUpRight size={20} aria-hidden="true"/></ContextLink></TransitionPanel></div>
      </div>
      <p className="network-legend">Lines connect initiatives with shared editorial goal tags. They do not represent people, partnerships or membership. Homepage preview; current availability requires confirmation.</p>
    </div>
  </section>;
}
