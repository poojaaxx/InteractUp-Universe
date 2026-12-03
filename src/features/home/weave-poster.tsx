import type { GoalId } from "./goals";

const paths = [
  { id: "ideas", color: "#625a7c", d: "M208 492C296 544 462 458 492 316C523 169 433 115 343 183C262 245 250 332 296 398" },
  { id: "connections", color: "#e1ded2", d: "M157 379C84 319 177 112 288 97C402 81 502 304 422 410C350 507 214 423 233 335" },
  { id: "confidence", color: "#b9b8ad", d: "M162 491C176 387 361 310 438 199C514 87 427 51 350 104C273 159 178 289 142 377C117 435 119 482 162 491" },
];

export function WeavePoster({ selected }: { selected: GoalId }) {
  return <svg className="weave-poster" viewBox="0 0 640 600" fill="none" aria-hidden="true">
    {paths.map(({ id, color, d }) => <g key={id}>
      <path d={d} stroke="#050608" strokeWidth="55" strokeLinejoin="round" transform="translate(3 7)" />
      <path d={d} stroke={selected === id ? "#c4f82a" : color} strokeWidth="50" strokeLinejoin="round" />
      <path d={d} stroke="#ffffff" strokeOpacity="0.09" strokeWidth="1" transform="translate(-21 -1)" />
    </g>)}
  </svg>;
}
