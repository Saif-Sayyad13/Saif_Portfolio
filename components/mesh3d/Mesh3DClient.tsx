'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

type Mode = 'ai-ml' | 'dev' | 'support';

const NODE_COUNT = 1200;

interface Mesh3DClientProps {
  mode: Mode;
  accent: string;
  paused: boolean;
}

// All R3F hooks live in MeshScene, which is always rendered inside <Canvas>.
// Mesh3DClient itself mounts the Canvas and must never call useFrame/useThree.
function MeshScene({ mode, accent, paused }: Mesh3DClientProps) {
  const positionsRef = useRef<Float32Array>(new Float32Array(NODE_COUNT * 3));
  const targetsRef = useRef<Float32Array>(new Float32Array(NODE_COUNT * 3));
  const colorsRef = useRef<Float32Array>(new Float32Array(NODE_COUNT * 3));
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const sceneRef = useRef<THREE.Scene>(null);

  const scene = useThree((state) => state.scene);
  useEffect(() => {
    sceneRef.current = scene;
  }, [scene]);

  // Build per-mode target formation and colors (mutated in place so geometry attributes stay valid).
  useEffect(() => {
    const ac = new THREE.Color(accent);
    const targets = targetsRef.current;
    const colors = colorsRef.current;
    for (let i = 0; i < NODE_COUNT; i++) {
      const t = i / NODE_COUNT;
      let x = 0;
      let y = 0;
      let z = 0;
      if (mode === 'ai-ml') {
        // layered neural-net columns
        const layer = i % 5;
        x = (layer - 2) * 1.7;
        y = ((Math.floor(i / 5)) % 22) / 21 * 4.2 - 2.1;
        z = (Math.random() - 0.5) * 0.5;
      } else if (mode === 'dev') {
        // server / service topology clusters
        const cluster = i % 4;
        const cx = [-1.7, -0.55, 0.55, 1.7][cluster];
        x = cx + (Math.random() - 0.5) * 0.9;
        y = (Math.random() - 0.5) * 1.4 + (cluster % 2 === 0 ? 0.5 : -0.5);
        z = (Math.random() - 0.5) * 1.6;
      } else {
        // constellation of connected nodes
        const phi = t * Math.PI * 11;
        const r = 1.7;
        x = Math.sin(phi) * r + (Math.random() - 0.5) * 0.4;
        y = (t - 0.5) * 2.6 + (Math.random() - 0.5) * 0.4;
        z = Math.cos(phi) * r + (Math.random() - 0.5) * 0.4;
      }
      targets[3 * i] = x;
      targets[3 * i + 1] = y;
      targets[3 * i + 2] = z;
      colors[3 * i] = 0.45 + 0.55 * ac.r;
      colors[3 * i + 1] = 0.45 + 0.55 * ac.g;
      colors[3 * i + 2] = 0.45 + 0.55 * ac.b;
    }
    // snap positions to the new formation; useFrame then lerps
    positionsRef.current.set(targets);
    colorsRef.current.set(colors);
  }, [mode, accent]);

  const pointsGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positionsRef.current, 3));
    g.setAttribute('color', new THREE.BufferAttribute(colorsRef.current, 3));
    g.setDrawRange(0, NODE_COUNT);
    return g;
  }, []);

  const linesGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array((NODE_COUNT - 1) * 2 * 3);
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);

  useEffect(() => {
    const colorAttr = pointsRef.current?.geometry.attributes.color;
    if (colorAttr) colorAttr.needsUpdate = true;
  }, [accent]);

  useFrame((state) => {
    if (paused) return;
    const pos = positionsRef.current;
    const tgt = targetsRef.current;
    if (!pos || !tgt) return;
    const { mouse } = state;
    const mx = mouse.x * 2.4;
    const my = mouse.y * 1.7;
    const speed = 0.07;

    for (let i = 0; i < NODE_COUNT; i++) {
      let x = pos[3 * i];
      let y = pos[3 * i + 1];
      let z = pos[3 * i + 2];
      let tx = tgt[3 * i];
      let ty = tgt[3 * i + 1];
      const tz = tgt[3 * i + 2];

      // cursor repulsion
      const dx = x - mx;
      const dy = y - my;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < 1.3) {
        const f = (1.3 - d) / 1.3;
        tx += dx * f * 0.7;
        ty += dy * f * 0.7;
      }

      x += (tx - x) * speed;
      y += (ty - y) * speed;
      z += (tz - z) * speed * 0.5;
      pos[3 * i] = x;
      pos[3 * i + 1] = y;
      pos[3 * i + 2] = z;
    }

    const pAttr = pointsRef.current?.geometry.attributes.position;
    if (pAttr) pAttr.needsUpdate = true;

    const lineAttr = linesRef.current?.geometry.attributes.position;
    if (lineAttr) {
      let e = 0;
      for (let i = 0; i < NODE_COUNT - 1; i++) {
        lineAttr.setXYZ(e, pos[3 * i], pos[3 * i + 1], pos[3 * i + 2]);
        e++;
        lineAttr.setXYZ(e, pos[3 * i + 3], pos[3 * i + 4], pos[3 * i + 5]);
        e++;
      }
      lineAttr.needsUpdate = true;
    }

    if (sceneRef.current) {
      sceneRef.current.rotation.y += 0.0006;
      sceneRef.current.rotation.x += 0.0003;
    }
  });

  return (
    <>
      <mesh ref={pointsRef} geometry={pointsGeo}>
        <pointsMaterial size={0.055} vertexColors transparent opacity={0.9} sizeAttenuation />
      </mesh>
      <lineSegments ref={linesRef} geometry={linesGeo}>
        <lineBasicMaterial vertexColors transparent opacity={0.2} />
      </lineSegments>
    </>
  );
}

export default function Mesh3DClient({ mode, accent, paused }: Mesh3DClientProps) {
  return (
    <Canvas camera={{ position: [0, 0, 5.6], fov: 45 }} dpr={[1, 1.5]}>
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 4, 5]} intensity={0.5} />
      <MeshScene mode={mode} accent={accent} paused={paused} />
    </Canvas>
  );
}
