import { BufferGeometry, CatmullRomCurve3, Float32BufferAttribute, Vector3 } from "three";
import type { GoalId } from "@/features/home/goals";

const profiles: Record<GoalId, [number, number, number][]> = {
  confidence: [[-2.1, -2, 0.7], [-1.5, -0.5, 1], [0.4, 1.5, 0.8], [1.7, 1.7, -0.2], [2.1, 0.6, -0.8], [1.3, -0.2, -0.5], [-0.6, -1.1, 0.2], [-0.85, -2.4, 1.2]],
  connections: [[-2.4, -0.6, -0.2], [-2.2, 0.8, -0.6], [-1.1, 2.2, -0.6], [0.1, 2.3, -0.1], [1.4, 1.2, 0.5], [1.7, -0.5, 1], [0.8, -1.5, 0.7], [-0.4, -1.4, -0.1], [-1.4, -0.6, -0.5]],
  ideas: [[-1.3, -2, -1], [0.1, -2, -0.4], [1.8, -0.9, 0.2], [2.4, 0.7, 0.1], [1.8, 1.6, -0.4], [0.4, 1.3, -1], [-0.6, 0.2, -1.1], [-0.6, -0.8, -0.9]],
};

export function createRibbonGeometry(goal: GoalId) {
  const curve = new CatmullRomCurve3(profiles[goal].map((point) => new Vector3(...point)), false, "centripetal");
  const width = goal === "ideas" ? 0.58 : 0.72;
  const thickness = 0.085;
  const radius = 0.035;
  const section: [number, number][] = [];
  const corners = [[width / 2 - radius, thickness / 2 - radius], [-width / 2 + radius, thickness / 2 - radius], [-width / 2 + radius, -thickness / 2 + radius], [width / 2 - radius, -thickness / 2 + radius]];
  corners.forEach(([x, y], corner) => {
    for (let step = 0; step < 4; step++) {
      const angle = corner * Math.PI / 2 + step / 3 * Math.PI / 2;
      section.push([x + Math.cos(angle) * radius, y + Math.sin(angle) * radius]);
    }
  });

  const positions: number[] = [];
  const indices: number[] = [];
  const steps = 150;
  for (let step = 0; step <= steps; step++) {
    const t = step / steps;
    const point = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t).normalize();
    const normal = new Vector3(-tangent.y, tangent.x, 0).normalize();
    const twist = Math.sin(t * Math.PI * 2 + (goal === "ideas" ? 0.7 : 0)) * 0.52;
    normal.applyAxisAngle(tangent, twist);
    const binormal = new Vector3().crossVectors(tangent, normal).normalize();
    for (const [across, depth] of section) {
      const vertex = point.clone().addScaledVector(normal, across).addScaledVector(binormal, depth);
      positions.push(vertex.x, vertex.y, vertex.z);
    }
    if (step < steps) {
      for (let j = 0; j < section.length; j++) {
        const a = step * section.length + j;
        const b = (step + 1) * section.length + j;
        const d = step * section.length + (j + 1) % section.length;
        const c = (step + 1) * section.length + (j + 1) % section.length;
        indices.push(a, d, b, b, d, c);
      }
    }
  }
  const end = steps * section.length;
  for (let j = 1; j < section.length - 1; j++) indices.push(0, j + 1, j, end, end + j, end + j + 1);
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}
