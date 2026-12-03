"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { Color, Group, Mesh, MeshStandardMaterial, PCFShadowMap } from "three";
import { OrthographicCamera } from "@react-three/drei/core/OrthographicCamera.js";
import type { GoalId } from "@/features/home/goals";
import { goalViews, pathColors } from "@/features/home/weave-form";
import { createRibbonGeometry } from "./ribbon-geometry";
function Ribbon({ id, selected }: {
    id: GoalId;
    selected: GoalId;
}) {
    const geometry = useMemo(() => createRibbonGeometry(id), [id]);
    const mesh = useRef<Mesh>(null), material = useRef<MeshStandardMaterial>(null);
    const color = useMemo(() => new Color(selected === id ? "#c4f82a" : pathColors[id]), [id, selected]);
    const invalidate = useThree(state => state.invalidate);
    useEffect(() => { invalidate(); }, [color, invalidate]);
    useEffect(() => () => geometry.dispose(), [geometry]);
    useFrame((_, delta) => {
        if (!material.current || !mesh.current)
            return;
        const factor = 1 - Math.exp(-18 * Math.min(delta, .05)), z = selected === id ? .09 : 0, current = material.current.color;
        if (Math.abs(current.r - color.r) + Math.abs(current.g - color.g) + Math.abs(current.b - color.b) > .001 || Math.abs(mesh.current.position.z - z) > .0005) {
            current.lerp(color, factor);
            mesh.current.position.z += (z - mesh.current.position.z) * factor;
            invalidate();
        }
    });
    return <mesh geometry={geometry} ref={mesh} castShadow receiveShadow><meshStandardMaterial ref={material} color={pathColors[id]} roughness={.56} metalness={.06}/></mesh>;
}
type SceneProps = {
    selected: GoalId;
    onReady: () => void;
    onFailure: () => void;
    onDispose: () => void;
};
function Sculpture({ selected, onReady, onFailure, onDispose }: SceneProps) {
    const group = useRef<Group>(null), pointer = useRef({ x: 0, y: 0 }), entrance = useRef(0), frames = useRef(0);
    const { gl, size, invalidate } = useThree();
    useEffect(() => { invalidate(); }, [selected, invalidate]);
    useEffect(() => {
        const stage = gl.domElement.closest('.weave-stage');
        function move(event: Event) { if (!(event instanceof PointerEvent) || !stage)
            return; const b = stage.getBoundingClientRect(); pointer.current = { x: ((event.clientY - b.top) / b.height - .5) * .065, y: ((event.clientX - b.left) / b.width - .5) * .085 }; invalidate(); }
        function reset() { pointer.current = { x: 0, y: 0 }; invalidate(); }
        function lost(event: Event) { event.preventDefault(); onFailure(); }
        stage?.addEventListener('pointermove', move);
        stage?.addEventListener('pointerleave', reset);
        gl.domElement.addEventListener('webglcontextlost', lost);
        let frame = requestAnimationFrame(() => { frame = requestAnimationFrame(onReady); });
        return () => { cancelAnimationFrame(frame); stage?.removeEventListener('pointermove', move); stage?.removeEventListener('pointerleave', reset); gl.domElement.removeEventListener('webglcontextlost', lost); onDispose(); };
    }, [gl, invalidate, onReady, onFailure, onDispose]);
    useFrame((_, delta) => {
        const object = group.current;
        if (!object)
            return;
        frames.current++;
        gl.domElement.setAttribute("data-frames", String(frames.current));
        gl.domElement.setAttribute("data-triangles", String(gl.info.render.triangles));
        gl.domElement.setAttribute("data-draw-calls", String(gl.info.render.calls));
        entrance.current = Math.min(1, entrance.current + Math.min(delta, .05) / .42);
        const view = goalViews[selected], factor = 1 - Math.exp(-18 * Math.min(delta, .05));
        const target = [view.rotation[0] + pointer.current.x, view.rotation[1] + pointer.current.y, view.rotation[2]];
        const distance = Math.abs(object.rotation.x - target[0]) + Math.abs(object.rotation.y - target[1]) + Math.abs(object.rotation.z - target[2]) + Math.abs(object.position.x - view.offset[0]) + Math.abs(object.position.y - view.offset[1]);
        if (distance > .0004 || entrance.current < 1) {
            object.rotation.x += (target[0] - object.rotation.x) * factor;
            object.rotation.y += (target[1] - object.rotation.y) * factor;
            object.rotation.z += (target[2] - object.rotation.z) * factor;
            object.position.x += (view.offset[0] - object.position.x) * factor;
            object.position.y += (view.offset[1] - object.position.y) * factor;
            object.scale.setScalar(.97 + .03 * (1 - (1 - entrance.current) ** 3));
            invalidate();
        } else {
            object.rotation.set(target[0], target[1], target[2]);
            object.position.set(view.offset[0], view.offset[1], view.offset[2]);
            object.scale.setScalar(1);
        }
        gl.domElement.setAttribute("data-orientation", [object.rotation.x, object.rotation.y, object.rotation.z].map(n => n.toFixed(4)).join(','));
    });
    return <>
  <OrthographicCamera makeDefault position={[0, 0, 12]} zoom={Math.min(size.width / 7.2, size.height / 6.1)} near={.1} far={100}/>
  <hemisphereLight args={['#f4eee0', '#3c3448', 1.65]}/>
  <directionalLight position={[-3, 5, 6]} intensity={2.8} color="#fff4e4" castShadow shadow-mapSize={[1024, 1024]} shadow-radius={3} shadow-camera-left={-4} shadow-camera-right={4} shadow-camera-top={4} shadow-camera-bottom={-4} shadow-normalBias={.025}/>
  <directionalLight position={[4, -1, 3]} intensity={1.2} color="#b3a4e8"/>
  <group ref={group} rotation={goalViews.confidence.rotation} scale={.97}>
   <Ribbon id="ideas" selected={selected}/><Ribbon id="connections" selected={selected}/><Ribbon id="confidence" selected={selected}/>
  </group>
 </>;
}
export default function LivingWeaveScene(props: SceneProps) {
    return <Canvas className="weave-renderer" orthographic camera={{ position: [0, 0, 12], zoom: 80 }} dpr={[1, 1.5]} frameloop="demand" shadows={{ type: PCFShadowMap }} gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }} fallback={null}><Sculpture {...props}/></Canvas>;
}
