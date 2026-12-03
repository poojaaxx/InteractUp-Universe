import type { Initiative } from "./content";
export function InitiativeArt({ kind, className = "" }: {
    kind: Initiative["art"];
    className?: string;
}) {
    return <svg className={`initiative-art art-${kind} ${className}`} viewBox="0 0 500 400" fill="none" aria-hidden="true">
    {kind === "voice" && <><path d="M80 75H360V245H227L155 318V245H80Z" fill="currentColor"/><path d="M190 116V203M227 98V218M264 129V186M301 111V208" stroke="var(--art-ink)" strokeWidth="9"/><path d="M255 287H418V109" stroke="var(--art-ink)" strokeWidth="2"/></>}
    {kind === "table" && <><ellipse cx="250" cy="200" rx="152" ry="88" stroke="currentColor" strokeWidth="46"/><path d="M180 100L120 55M320 100L380 55M170 297L112 350M330 298L390 350" stroke="var(--art-ink)" strokeWidth="32"/><path d="M240 161L283 186L249 233L210 202Z" fill="var(--art-ink)"/></>}
    {kind === "fold" && <><path d="M90 100L207 57L290 143L408 101V295L290 337L207 252L90 294Z" fill="currentColor"/><path d="M207 57V252M290 143V337" stroke="var(--art-ink)" strokeWidth="2"/><path d="M120 147L175 127M120 173L175 153M323 170L379 150M323 196L379 176" stroke="var(--art-ink)" strokeWidth="6"/></>}
    {kind === "spark" && <><path d="M105 315C60 230 150 99 259 113S403 227 338 260S215 236 239 183S338 121 395 54" stroke="currentColor" strokeWidth="42"/><path d="M342 50L400 48L397 106" stroke="var(--art-ink)" strokeWidth="9"/><path d="M85 348H416" stroke="var(--art-ink)" strokeWidth="2"/></>}
    {kind === "window" && <><path d="M106 325V142C106 51 393 51 393 142V325Z" fill="currentColor"/><path d="M144 325V158C144 101 355 101 355 158V325M250 104V326M147 215H354" stroke="var(--art-ink)" strokeWidth="7"/><path d="M72 345H428" stroke="var(--art-ink)" strokeWidth="2"/></>}
  </svg>;
}
