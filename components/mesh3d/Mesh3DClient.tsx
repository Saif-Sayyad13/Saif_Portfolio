'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

type Mode = 'ai-ml' | 'dev' | 'support' | 'qa';

const NODE_COUNT = 450; // subtle decorative mesh, well under the ~1,500 node ceiling
const NEIGHBORS = 1; // each node links to at most one near neighbour
const MAX_EDGE_DIST = 1.0; // never draw long diagonals across the view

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

  // Build per-mode target formation, node colors, and near-neighbour edges.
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
      // nodes tinted with the mode accent, kept faint
      colors[3 * i] = ac.r;
      colors[3 * i + 1] = ac.g;
      colors[3 * i + 2] = ac.b;
    }
    // snap positions to the new formation; useFrame then lerps
    positionsRef.current.set(targets);
    colorsRef.current.set(colors);

    // Edges only between near neighbours, built per formation so they never
    // cross-cut the view (which produced the opaque shard effect).
    const edges = new Int32Array(NODE_COUNT * NEIGHBORS * 2);
    let e = 0;
    if (mode === 'support') {
      // Constellation: connect consecutive nodes along the spiral index order
      // → smooth curves, no cross-turn connections.
      for (let i = 0; i < NODE_COUNT - 1; i++) {
        const j = i + 1;
        const dx = targets[3 * i] - targets[3 * j];
        const dy = targets[3 * i + 1] - targets[3 * j + 1];
        const dz = targets[3 * i + 2] - targets[3 * j + 2];
        if (dx * dx + dy * dy + dz * dz > MAX_EDGE_DIST * MAX_EDGE_DIST) continue;
        edges[e * 2] = i;
        edges[e * 2 + 1] = j;
        e++;
      }
    } else if (mode === 'dev') {
      // Clusters: connect each node to near neighbours within the same cluster.
      for (let i = 0; i < NODE_COUNT; i++) {
        const ci = i % 4;
        const ix = targets[3 * i];
        const iy = targets[3 * i + 1];
        const iz = targets[3 * i + 2];
        let added = 0;
        for (let j = i + 1; j < NODE_COUNT && added < NEIGHBORS; j++) {
          if (j % 4 !== ci) continue;
          const dx = ix - targets[3 * j];
          const dy = iy - targets[3 * j + 1];
          const dz = iz - targets[3 * j + 2];
          if (dx * dx + dy * dy + dz * dz > MAX_EDGE_DIST * MAX_EDGE_DIST) continue;
          edges[e * 2] = i;
          edges[e * 2 + 1] = j;
          e++;
          added++;
        }
      }
    } else {
      // ai-ml columns: connect vertically adjacent nodes within the same column
      // (column = i % 5) → clean neural-net rails.
      for (let i = 0; i < NODE_COUNT; i++) {
        const ci = i % 5;
        const ix = targets[3 * i];
        const iy = targets[3 * i + 1];
        const iz = targets[3 * i + 2];
        let added = 0;
        for (let j = i + 1; j < NODE_COUNT && added < NEIGHBORS; j++) {
          if (j % 5 !== ci) continue;
          const dx = ix - targets[3 * j];
          const dy = iy - targets[3 * j + 1];
          const dz = iz - targets[3 * j + 2];
          if (dx * dx + dy * dy + dz * dz > MAX_EDGE_DIST * MAX_EDGE_DIST) continue;
          edges[e * 2] = i;
          edges[e * 2 + 1] = j;
          e++;
          added++;
        }
      }
    }
    edgesRef.current = edges;
    edgeCountRef.current = e;
  }, [mode, accent]);

  const edgesRef = useRef<Int32Array>(null);
  const edgeCountRef = useRef(0);

  const pointsGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positionsRef.current, 3));
    g.setAttribute('color', new THREE.BufferAttribute(colorsRef.current, 3));
    g.setDrawRange(0, NODE_COUNT);
    return g;
  }, []);

  const linesGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    // Max capacity: every node links to NEIGHBORS others (2 vertices per edge).
    const pos = new Float32Array(NODE_COUNT * NEIGHBORS * 2 * 3);
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setDrawRange(0, 0);
    return g;
  }, []);

  useEffect(() => {
    linesGeo.setDrawRange(0, edgeCountRef.current * 2);
    const attr = linesGeo.attributes.position;
    if (attr) attr.needsUpdate = true;
  }, [mode, accent]);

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
    const edges = edgesRef.current;
    const edgeCount = edgeCountRef.current;
    if (lineAttr && edges) {
      let e = 0;
      for (let i = 0; i < edgeCount; i++) {
        const a = edges[i * 2];
        const b = edges[i * 2 + 1];
        lineAttr.setXYZ(e, pos[3 * a], pos[3 * a + 1], pos[3 * a + 2]);
        e++;
        lineAttr.setXYZ(e, pos[3 * b], pos[3 * b + 1], pos[3 * b + 2]);
        e++;
      }
      lineAttr.needsUpdate = true;
    }

    // Very slow, subtle rotation so the mesh stays decorative behind the content.
    if (sceneRef.current) {
      sceneRef.current.rotation.y += 0.00004;
      sceneRef.current.rotation.x += 0.00002;
    }
  });

  return (
    <>
      <mesh ref={pointsRef} geometry={pointsGeo}>
        <pointsMaterial
          size={0.016}
          vertexColors
          transparent
          opacity={0.14}
          sizeAttenuation
          depthWrite={false}
        />
      </mesh>
      <lineSegments ref={linesRef} geometry={linesGeo}>
        <lineBasicMaterial
          color={new THREE.Color(accent)}
          transparent
          opacity={0.05}
          depthWrite={false}
        />
      </lineSegments>
    </>
  );
}

export default function Mesh3DClient({ mode, accent, paused }: Mesh3DClientProps) {
  return (
    <Canvas camera={{ position: [0, 0, 9], fov: 35 }} dpr={[1, 1.5]}>
      <ambientLight intensity={0.4} />
      <pointLight position={[6, 6, 8]} intensity={0.4} />
      <MeshScene mode={mode} accent={accent} paused={paused} />
    </Canvas>
  );
}
