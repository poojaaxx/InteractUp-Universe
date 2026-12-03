import { BufferGeometry, Float32BufferAttribute } from "three";
import { ribbonSection, type PathId, type Point3 } from "@/features/home/weave-form";
export function createRibbonGeometry(goal: PathId, points?: Point3[]) {
    const positions: number[] = [], indices: number[] = [], steps = 150, sectionSize = 16;
    for (let step = 0; step <= steps; step++) {
        const { center, across, depth, width, thickness } = ribbonSection(goal, step / steps, points);
        const radius = .022;
        const corners = [[width / 2 - radius, thickness / 2 - radius], [-width / 2 + radius, thickness / 2 - radius], [-width / 2 + radius, -thickness / 2 + radius], [width / 2 - radius, -thickness / 2 + radius]];
        corners.forEach(([x, y], corner) => {
            for (let j = 0; j < 4; j++) {
                const angle = corner * Math.PI / 2 + j / 3 * Math.PI / 2;
                const a = x + Math.cos(angle) * radius, d = y + Math.sin(angle) * radius;
                positions.push(...center.map((v, i) => v + across[i] * a + depth[i] * d));
            }
        });
        if (step < steps)
            for (let j = 0; j < sectionSize; j++) {
                const a = step * sectionSize + j, b = (step + 1) * sectionSize + j, d = step * sectionSize + (j + 1) % sectionSize, c = (step + 1) * sectionSize + (j + 1) % sectionSize;
                indices.push(a, d, b, b, d, c);
            }
    }
    const end = steps * sectionSize;
    for (let j = 1; j < sectionSize - 1; j++)
        indices.push(0, j + 1, j, end, end + j, end + j + 1);
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    geometry.computeBoundingSphere();
    return geometry;
}
