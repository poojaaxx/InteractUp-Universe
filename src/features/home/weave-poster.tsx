import type { GoalId } from "./goals";
import { pathIds, pathColors, ribbonSection, projectPoint, type Point3 } from "./weave-form";
// Depth-sorted cross-section faces preserve the actual open paths and twists without Three.js.
export function WeavePoster({ selected }: {
    selected: GoalId;
}) {
    const faces: {
        id: GoalId;
        depth: number;
        d: string;
        side: number;
    }[] = [];
    for (const id of pathIds) {
        const rings: Point3[][] = [];
        for (let step = 0; step <= 44; step++) {
            const { center, across, depth, width, thickness } = ribbonSection(id, step / 44);
            rings.push([[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, d]) => projectPoint(center.map((v, i) => v + across[i] * a * width / 2 + depth[i] * d * thickness / 2) as Point3, selected)));
        }
        for (let step = 0; step < 44; step++)
            for (let side = 0; side < 4; side++) {
                const points = [rings[step][side], rings[step + 1][side], rings[step + 1][(side + 1) % 4], rings[step][(side + 1) % 4]];
                const a = points[1].map((v, i) => v - points[0][i]), b = points[3].map((v, i) => v - points[0][i]);
                const normal = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
                // Polygon traversal is opposite to the mesh's triangle winding.
                if (normal[2] > 0)
                    continue;
                faces.push({ id, depth: points.reduce((n, p) => n + p[2], 0) / 4, d: points.map(([x, y], i) => `${i ? 'L' : 'M'}${(320 + x * 79).toFixed(1)},${(270 - y * 79).toFixed(1)}`).join('') + 'Z', side });
            }
    }
    faces.sort((a, b) => a.depth - b.depth);
    return <svg className="weave-poster" viewBox="0 0 640 540" fill="none" aria-hidden="true">
  <defs>{pathIds.flatMap(id => [false, true].map(edge => {
            const color = id === selected ? '#c4f82a' : pathColors[id];
            const shade = (factor: number) => `rgb(${[1, 3, 5].map(offset => Math.round(parseInt(color.slice(offset, offset + 2), 16) * factor)).join(',')})`;
            return <linearGradient key={`${id}-${edge}`} id={`poster-${id}-${edge}`} gradientUnits="userSpaceOnUse" x1="120" y1="60" x2="480" y2="510"><stop stopColor={shade(edge ? .65 : 1)}/><stop offset=".5" stopColor={shade(edge ? .5 : .88)}/><stop offset="1" stopColor={shade(edge ? .58 : .98)}/></linearGradient>;
        }))}</defs>
  {faces.map((face, i) => {
            const fill = `url(#poster-${face.id}-${face.side % 2 === 1})`;
            return <path key={i} d={face.d} fill={fill} stroke={fill} strokeWidth="1" strokeLinejoin="round"/>;
        })}
 </svg>;
}
