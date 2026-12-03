"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { Color, Group, Mesh, MeshStandardMaterial } from "three";
import { OrthographicCamera } from "@react-three/drei/core/OrthographicCamera.js";
import type { GoalId } from "@/features/home/goals";
import { createRibbonGeometry } from "./ribbon-geometry";

const colors = { confidence: "#b9b8ad", connections: "#e1ded2", ideas: "#625a7c" };

function Ribbon({ id, selected }: { id: GoalId; selected: GoalId }) {
  const geometry = useMemo(() => createRibbonGeometry(id), [id]);
  const mesh = useRef<Mesh>(null);
  const material = useRef<MeshStandardMaterial>(null);
  const color = useMemo(() => new Color(selected === id ? "#c4f82a" : colors[id]), [id, selected]);
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => { invalidate(); }, [color, invalidate]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useFrame((_, delta) => {
    if (!material.current || !mesh.current) return;
    const factor = 1 - Math.exp(-14 * Math.min(delta, 0.05));
    const targetZ = selected === id ? 0.12 : 0;
    const current = material.current.color;
    const colorDistance = Math.abs(current.r - color.r) + Math.abs(current.g - color.g) + Math.abs(current.b - color.b);
    const moving = Math.abs(mesh.current.position.z - targetZ) > 0.0005 || colorDistance > 0.001;
    if (moving) {
      material.current.color.lerp(color, factor);
      mesh.current.position.z += (targetZ - mesh.current.position.z) * factor;
      invalidate();
    }
  });
  return <mesh geometry={geometry} ref={mesh} castShadow receiveShadow>
    <meshStandardMaterial ref={material} color={colors[id]} roughness={0.7} metalness={0.02} />
  </mesh>;
}

type SceneProps = { selected: GoalId; onReady: () => void; onFailure: () => void; onDispose: () => void };

function Sculpture({ selected, onReady, onFailure, onDispose }: SceneProps) {
  const group = useRef<Group>(null);
  const target = useRef({ x: -0.1, y: -0.22 });
  const { gl, size, invalidate } = useThree();
  const frames = useRef(0);

  useEffect(() => {
    const stage = gl.domElement.closest(".weave-stage");
    function move(event: Event) {
      if (!(event instanceof PointerEvent) || !stage) return;
      const bounds = stage.getBoundingClientRect();
      target.current = { x: -0.1 + ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.08, y: -0.22 + ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.1 };
      invalidate();
    }
    function reset() { target.current = { x: -0.1, y: -0.22 }; invalidate(); }
    function lost(event: Event) { event.preventDefault(); onFailure(); }
    stage?.addEventListener("pointermove", move);
    stage?.addEventListener("pointerleave", reset);
    gl.domElement.addEventListener("webglcontextlost", lost);
    let frame = requestAnimationFrame(() => { frame = requestAnimationFrame(onReady); });
    return () => {
      cancelAnimationFrame(frame);
      stage?.removeEventListener("pointermove", move);
      stage?.removeEventListener("pointerleave", reset);
      gl.domElement.removeEventListener("webglcontextlost", lost);
      onDispose();
    };
  }, [gl, invalidate, onReady, onFailure, onDispose]);

  useFrame((_, delta) => {
    frames.current++;
    gl.domElement.setAttribute("data-frames", String(frames.current));
    gl.domElement.setAttribute("data-triangles", String(gl.info.render.triangles));
    gl.domElement.setAttribute("data-draw-calls", String(gl.info.render.calls));
    if (!group.current) return;
    const { x, y } = target.current;
    if (Math.abs(group.current.rotation.x - x) + Math.abs(group.current.rotation.y - y) > 0.0001) {
      const factor = 1 - Math.exp(-12 * Math.min(delta, 0.05));
      group.current.rotation.x += (x - group.current.rotation.x) * factor;
      group.current.rotation.y += (y - group.current.rotation.y) * factor;
      invalidate();
    }
  });

  return <>
    <OrthographicCamera makeDefault position={[0, 0, 10]} zoom={Math.min(size.width / 6.8, size.height / 6.1)} near={0.1} far={100} />
    <ambientLight intensity={0.9} />
    <directionalLight position={[-4, 6, 7]} intensity={3.5} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-4} shadow-camera-right={4} shadow-camera-top={4} shadow-camera-bottom={-4} shadow-normalBias={0.03} />
    <directionalLight position={[5, 0, 3]} intensity={1.4} color="#e4e2ef" />
    <group ref={group} rotation={[-0.1, -0.22, -0.19]} position={[0, 0.1, 0]}>
      <Ribbon id="ideas" selected={selected} />
      <Ribbon id="connections" selected={selected} />
      <Ribbon id="confidence" selected={selected} />
    </group>
  </>;
}

export default function LivingWeaveScene(props: SceneProps) {
  return <Canvas className="weave-renderer" orthographic camera={{ position: [0, 0, 10], zoom: 80 }} dpr={[1, 1.5]} frameloop="demand" shadows gl={{ antialias: true, alpha: true, powerPreference: "low-power" }} fallback={null}>
    <Sculpture {...props} />
  </Canvas>;
}
