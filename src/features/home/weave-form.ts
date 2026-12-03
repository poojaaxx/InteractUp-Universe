// Shared sculptural definition for the lightweight SVG and WebGL mesh.
export type Point3 = [
    number,
    number,
    number
];
export type PathId = "confidence" | "connections" | "ideas";
export const pathIds: PathId[] = ["confidence", "connections", "ideas"];
export const pathColors = { confidence: "#b6afa0", connections: "#e5e0d4", ideas: "#9181b0" };
export const profiles: Record<PathId, Point3[]> = {
    confidence: [[-2.8, -1.8, .35], [-2.1, -1.5, .7], [-1.1, -.15, 1.15], [.1, .45, .75], [1.4, .15, -.25], [2.3, .85, -.65], [1.7, 2.15, -.35], [.6, 2.6, .1]],
    connections: [[-2.9, .1, -.6], [-1.9, 1.25, -.6], [-.7, 1.35, -.2], [.15, .2, 1], [.75, -1.3, 1.1], [1.85, -1.7, .2], [2.8, -.9, -.25]],
    ideas: [[-1.8, -2.4, -.45], [-.8, -1.8, -.8], [.1, -.35, -.65], [1, 1, -.1], [2, 1.6, .65], [2.8, 1.4, 1], [3.05, .55, .8]],
};
export function pointOnPath(points: Point3[], t: number): Point3 {
    const scaled = Math.min(.999999, Math.max(0, t)) * (points.length - 1), i = Math.floor(scaled), u = scaled - i;
    const p0 = points[Math.max(0, i - 1)], p1 = points[i], p2 = points[Math.min(points.length - 1, i + 1)], p3 = points[Math.min(points.length - 1, i + 2)];
    return [0, 1, 2].map(a => .5 * (2 * p1[a] + (-p0[a] + p2[a]) * u + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * u * u + (-p0[a] + 3 * p1[a] - 3 * p2[a] + p3[a]) * u * u * u)) as Point3;
}
export function ribbonSection(id: PathId, t: number, points = profiles[id]) {
    const center = pointOnPath(points, t), before = pointOnPath(points, Math.max(0, t - .001)), after = pointOnPath(points, Math.min(1, t + .001));
    const tangent = after.map((v, i) => v - before[i]), length = Math.hypot(...tangent);
    for (let i = 0; i < 3; i++)
        tangent[i] /= length;
    const planar = Math.hypot(tangent[0], tangent[1]), normal: Point3 = [-tangent[1] / planar, tangent[0] / planar, 0];
    const binormal: Point3 = [-tangent[2] * normal[1], tangent[2] * normal[0], tangent[0] * normal[1] - tangent[1] * normal[0]];
    const phase = id === 'confidence' ? 0 : id === 'connections' ? 1.4 : 2.6, twist = .5 * Math.sin(t * Math.PI * 2 + phase) + .24 * Math.cos(t * Math.PI * 3 + phase);
    const across = normal.map((n, i) => n * Math.cos(twist) + binormal[i] * Math.sin(twist)) as Point3;
    const depth = binormal.map((n, i) => n * Math.cos(twist) - normal[i] * Math.sin(twist)) as Point3;
    const width = (id === 'ideas' ? .57 : .75) * (.62 + .38 * Math.sin(Math.PI * t) ** .7) * (1 + .12 * Math.sin(t * Math.PI * 3 + phase));
    return { center, across, depth, width, thickness: .1 };
}
export const goalViews: Record<PathId, {
    rotation: Point3;
    offset: Point3;
}> = {
    confidence: { rotation: [-.17, -.26, -.17], offset: [0, 0, 0] },
    connections: { rotation: [.12, .22, -.04], offset: [-.1, .05, 0] },
    ideas: { rotation: [-.23, -.48, .1], offset: [-.15, -.07, 0] },
};
export function projectPoint(point: Point3, selected: PathId): Point3 {
    const { rotation: [rx, ry, rz], offset } = goalViews[selected];
    let [x, y, z] = point;
    const x1 = x * Math.cos(rz) - y * Math.sin(rz), y1 = x * Math.sin(rz) + y * Math.cos(rz);
    x = x1 * Math.cos(ry) + z * Math.sin(ry);
    z = -x1 * Math.sin(ry) + z * Math.cos(ry);
    y = y1 * Math.cos(rx) - z * Math.sin(rx);
    z = y1 * Math.sin(rx) + z * Math.cos(rx);
    return [x + offset[0], y + offset[1], z];
}
