import { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Text, Billboard } from '@react-three/drei';
import * as THREE from 'three';
import { kgNodes, kgEdges, nodeColors, type KGNode, type NodeType } from '../data/knowledgeGraphData';

// ── 3D Force simulation types ───────────────────────────────────────
interface SimNode extends KGNode {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  fx: number | null;
  fy: number | null;
  fz: number | null;
  radius: number;
}

interface SimEdge {
  source: SimNode;
  target: SimNode;
  label?: string;
  weight: number;
}

const NODE_RADIUS: Record<NodeType, number> = {
  waste: 1.1,
  process: 0.9,
  resource: 1.0,
  industry: 1.1,
};

// Shared 3D geometries (all instances reuse same GPU buffers)
const _edgeCylGeom = new THREE.CylinderGeometry(1, 1, 1, 8);
const _arrowConeGeom = new THREE.ConeGeometry(1, 1, 8);
const _flowDotGeom = new THREE.SphereGeometry(0.07, 8, 8);
const _upVec = new THREE.Vector3(0, 1, 0);

// ── Build 3D simulation ─────────────────────────────────────────────
function buildSim3D() {
  const typeX: Record<NodeType, number> = {
    waste: -20,
    process: -6,
    resource: 8,
    industry: 22,
  };

  const typeZ: Record<NodeType, number> = {
    waste: 0,
    process: -4,
    resource: 4,
    industry: 0,
  };

  const nodeMap = new Map<string, SimNode>();
  const byType: Record<NodeType, KGNode[]> = { waste: [], process: [], resource: [], industry: [] };
  for (const n of kgNodes) byType[n.type].push(n);

  for (const type of Object.keys(byType) as NodeType[]) {
    const group = byType[type];
    group.forEach((n, i) => {
      const spread = (group.length - 1) * 3;
      const startY = -spread / 2;
      const jitter = () => (Math.random() - 0.5) * 3;
      nodeMap.set(n.id, {
        ...n,
        x: typeX[type] + jitter(),
        y: startY + i * 3 + jitter(),
        z: typeZ[type] + jitter(),
        vx: 0, vy: 0, vz: 0,
        fx: null, fy: null, fz: null,
        radius: NODE_RADIUS[type],
      });
    });
  }

  const nodes = Array.from(nodeMap.values());
  const edges: SimEdge[] = kgEdges
    .map((e) => {
      const s = nodeMap.get(e.source);
      const t = nodeMap.get(e.target);
      if (!s || !t) return null;
      return { source: s, target: t, label: e.label, weight: e.weight };
    })
    .filter(Boolean) as SimEdge[];

  return { nodes, edges };
}

// ── 3D Force tick ───────────────────────────────────────────────────
function tick3D(nodes: SimNode[], edges: SimEdge[], alpha: number) {
  const repK = 120;
  const springK = 0.03;
  const restLen = 8;
  const centerK = 0.008;

  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i];
      const b = nodes[j];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dz = b.z - a.z;
      const d2 = dx * dx + dy * dy + dz * dz + 0.1;
      const d = Math.sqrt(d2);
      const f = (repK / d2) * alpha;
      const fx = (dx / d) * f;
      const fy = (dy / d) * f;
      const fz = (dz / d) * f;
      if (a.fx === null) { a.vx -= fx; a.vy -= fy; a.vz -= fz; }
      if (b.fx === null) { b.vx += fx; b.vy += fy; b.vz += fz; }
    }
  }

  for (const e of edges) {
    const dx = e.target.x - e.source.x;
    const dy = e.target.y - e.source.y;
    const dz = e.target.z - e.source.z;
    const d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
    const disp = (d - restLen) * springK * alpha;
    const fx = (dx / d) * disp;
    const fy = (dy / d) * disp;
    const fz = (dz / d) * disp;
    if (e.source.fx === null) { e.source.vx += fx; e.source.vy += fy; e.source.vz += fz; }
    if (e.target.fx === null) { e.target.vx -= fx; e.target.vy -= fy; e.target.vz -= fz; }
  }

  const damp = 0.72;
  for (const n of nodes) {
    if (n.fx !== null) { n.x = n.fx; n.y = n.fy!; n.z = n.fz!; continue; }
    n.vx += -n.x * centerK * alpha;
    n.vy += -n.y * centerK * alpha;
    n.vz += -n.z * centerK * alpha;
    n.vx *= damp;
    n.vy *= damp;
    n.vz *= damp;
    n.x += n.vx;
    n.y += n.vy;
    n.z += n.vz;
  }
}

// ── Tooltip panel ───────────────────────────────────────────────────
function NodeTooltip({ node, pos }: { node: SimNode; pos: { x: number; y: number } }) {
  const colors = nodeColors[node.type];
  const typeLabel: Record<NodeType, string> = {
    waste: 'Waste Input', process: 'Processing Step', resource: 'Resource Output', industry: 'Industry End-Use',
  };

  return (
    <div style={{
      position: 'absolute',
      left: pos.x + 16,
      top: pos.y - 8,
      maxWidth: 280,
      background: '#111a16',
      border: `1px solid ${colors.stroke}55`,
      borderRadius: 10,
      padding: '12px 14px',
      pointerEvents: 'none',
      zIndex: 20,
      boxShadow: `0 8px 32px rgba(0,0,0,0.6), 0 0 0 1px ${colors.stroke}22`,
    }}>
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        background: `${colors.stroke}15`,
        border: `1px solid ${colors.stroke}33`,
        borderRadius: 100,
        padding: '2px 8px',
        marginBottom: 6,
      }}>
        <div style={{ width: 6, height: 6, borderRadius: '50%', background: colors.stroke }} />
        <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 10, color: colors.text, textTransform: 'uppercase', letterSpacing: '0.8px', fontWeight: 600 }}>
          {typeLabel[node.type]}
        </span>
      </div>
      <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: 15, fontWeight: 700, color: '#e8e4dc', marginBottom: 2 }}>
        {node.label}
      </div>
      {node.subtitle && (
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: colors.text, marginBottom: 6 }}>
          {node.subtitle}
        </div>
      )}
      {node.description && (
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.45)', lineHeight: 1.6, margin: 0 }}>
          {node.description}
        </p>
      )}
    </div>
  );
}

// ── Legend ──────────────────────────────────────────────────────────
const LEGEND_ITEMS: { type: NodeType; label: string }[] = [
  { type: 'waste', label: 'Waste Input' },
  { type: 'process', label: 'Processing Step' },
  { type: 'resource', label: 'Resource Output' },
  { type: 'industry', label: 'Industry End-Use' },
];

const TYPE_FILTER_DEFAULT: Record<NodeType, boolean> = {
  waste: true, process: true, resource: true, industry: true,
};

// ── 3D Node sphere component ────────────────────────────────────────
function Node3D({
  node,
  isFocused,
  isDimmed,
  isSelected,
  onHover,
  onUnhover,
  onClick,
}: {
  node: SimNode;
  isFocused: boolean;
  isDimmed: boolean;
  isSelected: boolean;
  onHover: (node: SimNode) => void;
  onUnhover: () => void;
  onClick: (node: SimNode) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const colors = nodeColors[node.type];
  const opacity = isDimmed ? 0.12 : 1;

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.set(node.x, node.y, node.z);
    }
    // Pulsing emissive
    if (meshRef.current) {
      const mat = meshRef.current.material as THREE.MeshStandardMaterial;
      const pulse = Math.sin(state.clock.elapsedTime * 2.5 + node.x * 0.5) * 0.12;
      mat.emissiveIntensity = (isSelected ? 0.8 : isFocused ? 0.6 : 0.25) + pulse;
    }
    // Animated outer glow
    if (glowRef.current) {
      const breathe = 1.0 + Math.sin(state.clock.elapsedTime * 1.8 + node.z * 0.3) * 0.12;
      glowRef.current.scale.setScalar(node.radius * 2.5 * breathe);
      (glowRef.current.material as THREE.MeshBasicMaterial).opacity =
        isDimmed ? 0.02 : isFocused ? 0.18 : 0.06;
    }
  });

  const maxChars = 14;
  const labelText = node.label.length > maxChars ? node.label.slice(0, maxChars - 1) + '…' : node.label;

  return (
    <group ref={groupRef}>
      {/* Outer glow aura (always present, breathes) */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial
          color={colors.stroke}
          transparent
          opacity={0.06}
          depthWrite={false}
        />
      </mesh>

      {/* Focus ring */}
      {(isFocused || isSelected) && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[node.radius * 1.5, node.radius * 1.7, 32]} />
          <meshBasicMaterial
            color={colors.stroke}
            transparent
            opacity={isSelected ? 0.5 : 0.3}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* Main sphere */}
      <mesh
        ref={meshRef}
        onPointerOver={(e) => { e.stopPropagation(); onHover(node); }}
        onPointerOut={(e) => { e.stopPropagation(); onUnhover(); }}
        onClick={(e) => { e.stopPropagation(); onClick(node); }}
      >
        <sphereGeometry args={[node.radius, 32, 32]} />
        <meshStandardMaterial
          color={colors.stroke}
          emissive={colors.stroke}
          emissiveIntensity={0.25}
          transparent
          opacity={opacity}
          roughness={0.15}
          metalness={0.6}
        />
      </mesh>

      {/* Billboard label */}
      <Billboard position={[0, node.radius + 0.7, 0]}>
        <Text
          fontSize={0.5}
          color={isFocused ? '#ffffff' : isDimmed ? '#333' : colors.text}
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.03}
          outlineColor="#000000"
          font={undefined}
        >
          {labelText}
        </Text>
      </Billboard>
    </group>
  );
}

// ── Flow particle along edge ────────────────────────────────────────
function FlowDot({ edge, offset, color }: { edge: SimEdge; offset: number; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!meshRef.current) return;
    const t = ((state.clock.elapsedTime * 0.3 + offset) % 1);
    const s = edge.source, tgt = edge.target;
    meshRef.current.position.set(
      s.x + (tgt.x - s.x) * t,
      s.y + (tgt.y - s.y) * t,
      s.z + (tgt.z - s.z) * t,
    );
  });
  return (
    <mesh ref={meshRef} geometry={_flowDotGeom}>
      <meshBasicMaterial color={color} transparent opacity={0.9} depthWrite={false} />
    </mesh>
  );
}

// ── 3D Edge tube component ──────────────────────────────────────────
function Edge3D({
  edge,
  isHighlighted,
  hasAnyHighlight,
}: {
  edge: SimEdge;
  isHighlighted: boolean;
  hasAnyHighlight: boolean;
}) {
  const tubeRef = useRef<THREE.Mesh>(null);
  const arrowRef = useRef<THREE.Mesh>(null);
  const labelRef = useRef<THREE.Group>(null);
  const srcColor = nodeColors[edge.source.type].stroke;
  const tgtColor = nodeColors[edge.target.type].stroke;

  const _dir = useMemo(() => new THREE.Vector3(), []);
  const _quat = useMemo(() => new THREE.Quaternion(), []);

  useFrame(() => {
    const s = edge.source, t = edge.target;
    _dir.set(t.x - s.x, t.y - s.y, t.z - s.z);
    const len = _dir.length();
    if (len < 0.01) return;
    _dir.normalize();
    _quat.setFromUnitVectors(_upVec, _dir);

    const thickness = isHighlighted ? 0.06 : 0.018;
    const opacity = hasAnyHighlight ? (isHighlighted ? 0.9 : 0.04) : 0.18;

    if (tubeRef.current) {
      const m = tubeRef.current;
      m.position.set((s.x + t.x) / 2, (s.y + t.y) / 2, (s.z + t.z) / 2);
      m.quaternion.copy(_quat);
      m.scale.set(thickness, len, thickness);
      const mat = m.material as THREE.MeshStandardMaterial;
      mat.color.set(isHighlighted ? srcColor : '#1a2030');
      mat.emissive.set(isHighlighted ? srcColor : '#0a0f18');
      mat.emissiveIntensity = isHighlighted ? 0.7 : 0.05;
      mat.opacity = opacity;
    }

    // Arrow cone near target
    if (arrowRef.current) {
      const a = arrowRef.current;
      const arrowDist = edge.target.radius + 0.5;
      a.position.set(
        t.x - _dir.x * arrowDist,
        t.y - _dir.y * arrowDist,
        t.z - _dir.z * arrowDist,
      );
      a.quaternion.copy(_quat);
      const sc = isHighlighted ? 0.18 : 0.07;
      a.scale.set(sc, sc * 2.5, sc);
      const amat = a.material as THREE.MeshStandardMaterial;
      amat.color.set(isHighlighted ? tgtColor : '#1a2030');
      amat.emissive.set(isHighlighted ? tgtColor : '#000');
      amat.emissiveIntensity = isHighlighted ? 0.6 : 0;
      amat.opacity = hasAnyHighlight ? (isHighlighted ? 0.9 : 0.04) : 0.18;
    }

    if (labelRef.current) {
      labelRef.current.position.set(
        (s.x + t.x) / 2,
        (s.y + t.y) / 2 + 0.5,
        (s.z + t.z) / 2,
      );
    }
  });

  return (
    <group>
      {/* Tube */}
      <mesh ref={tubeRef} geometry={_edgeCylGeom}>
        <meshStandardMaterial transparent depthWrite={false} roughness={0.3} metalness={0.6} />
      </mesh>

      {/* Directional arrow */}
      <mesh ref={arrowRef} geometry={_arrowConeGeom}>
        <meshStandardMaterial transparent depthWrite={false} roughness={0.3} metalness={0.6} />
      </mesh>

      {/* Flow particles on highlighted */}
      {isHighlighted && (
        <>
          <FlowDot edge={edge} offset={0} color={srcColor} />
          <FlowDot edge={edge} offset={0.33} color={srcColor} />
          <FlowDot edge={edge} offset={0.66} color={tgtColor} />
        </>
      )}

      {/* Edge label */}
      {isHighlighted && edge.label && (
        <group ref={labelRef}>
          <Billboard>
            <Text
              fontSize={0.32}
              color="rgba(255,255,255,0.6)"
              anchorX="center"
              anchorY="middle"
              outlineWidth={0.025}
              outlineColor="#000000"
              font={undefined}
            >
              {edge.label}
            </Text>
          </Billboard>
        </group>
      )}
    </group>
  );
}

// ── Cosmic background (nebula particle field) ──────────────────────
function CosmicBackground() {
  const count = 700;
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      [0.75, 0.52, 0.99],  // lavender purple
      [0.18, 0.83, 0.75],   // teal
      [0.96, 0.45, 0.71],   // pink
      [0.22, 0.74, 0.97],   // sky blue
      [0.45, 0.25, 0.72],   // deep violet
      [0.35, 0.92, 0.82],   // mint
    ];
    for (let i = 0; i < count; i++) {
      // Spherical distribution for nebula feel
      const r = 35 + Math.random() * 85;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = c[0];
      col[i * 3 + 1] = c[1];
      col[i * 3 + 2] = c[2];
    }
    return [pos, col];
  }, []);

  const ref = useRef<THREE.Points>(null);
  useFrame((_s, dt) => {
    if (ref.current) {
      ref.current.rotation.y += dt * 0.006;
      ref.current.rotation.x += dt * 0.002;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.2}
        vertexColors
        transparent
        opacity={0.4}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// ── Scene: orchestrates sim + renders 3D graph ──────────────────────
function GraphScene({
  typeFilter,
  selectedNode,
  hoveredNode,
  onHoverNode,
  onUnhoverNode,
  onClickNode,
  simRef,
}: {
  typeFilter: Record<NodeType, boolean>;
  selectedNode: SimNode | null;
  hoveredNode: SimNode | null;
  onHoverNode: (node: SimNode, pos: { x: number; y: number }) => void;
  onUnhoverNode: () => void;
  onClickNode: (node: SimNode) => void;
  simRef: React.MutableRefObject<{ nodes: SimNode[]; edges: SimEdge[] }>;
}) {
  const alphaRef = useRef(1);
  const { camera, gl } = useThree();

  // Run physics each frame
  useFrame(() => {
    if (!simRef.current) return;
    const { nodes, edges } = simRef.current;
    if (alphaRef.current > 0.003) {
      const ticks = alphaRef.current > 0.5 ? 4 : alphaRef.current > 0.1 ? 2 : 1;
      for (let i = 0; i < ticks; i++) {
        tick3D(nodes, edges, alphaRef.current);
      }
      alphaRef.current *= 0.996;
    }
  });

  // Expose reheat
  (window as unknown as Record<string, unknown>).__kgReheat = () => {
    alphaRef.current = 0.6;
    if (simRef.current) {
      for (const n of simRef.current.nodes) { n.fx = null; n.fy = null; n.fz = null; }
    }
  };

  const sim = simRef.current;

  const highlightIds = new Set<string>();
  const focus = selectedNode || hoveredNode;
  if (focus) {
    highlightIds.add(focus.id);
    for (const e of sim.edges) {
      if (e.source.id === focus.id) highlightIds.add(e.target.id);
      if (e.target.id === focus.id) highlightIds.add(e.source.id);
    }
  }
  const hasHighlight = highlightIds.size > 0;

  const visibleIds = new Set(sim.nodes.filter((n) => typeFilter[n.type]).map((n) => n.id));

  const handleHover = useCallback((node: SimNode) => {
    // Project 3D position to screen for tooltip
    const vec = new THREE.Vector3(node.x, node.y, node.z);
    vec.project(camera);
    const rect = gl.domElement.getBoundingClientRect();
    const x = (vec.x * 0.5 + 0.5) * rect.width;
    const y = (-vec.y * 0.5 + 0.5) * rect.height;
    onHoverNode(node, { x, y });
  }, [camera, gl, onHoverNode]);

  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[30, 30, 30]} intensity={1.0} color="#ffffff" />
      <pointLight position={[-30, -15, 25]} intensity={0.6} color="#c084fc" />
      <pointLight position={[15, -25, -35]} intensity={0.5} color="#38bdf8" />
      <pointLight position={[0, 35, 0]} intensity={0.3} color="#2dd4bf" />

      <CosmicBackground />

      {/* Edges */}
      {sim.edges.map((e, i) => {
        if (!visibleIds.has(e.source.id) || !visibleIds.has(e.target.id)) return null;
        const isHighlighted = hasHighlight && highlightIds.has(e.source.id) && highlightIds.has(e.target.id);
        return (
          <Edge3D
            key={`e-${i}`}
            edge={e}
            isHighlighted={isHighlighted}
            hasAnyHighlight={hasHighlight}
          />
        );
      })}

      {/* Nodes */}
      {sim.nodes.map((n) => {
        if (!visibleIds.has(n.id)) return null;
        const isFocused = highlightIds.has(n.id);
        const isDimmed = hasHighlight && !isFocused;
        const isSelected = selectedNode?.id === n.id;
        return (
          <Node3D
            key={n.id}
            node={n}
            isFocused={isFocused}
            isDimmed={isDimmed}
            isSelected={isSelected}
            onHover={handleHover}
            onUnhover={onUnhoverNode}
            onClick={onClickNode}
          />
        );
      })}

      <OrbitControls
        enableDamping
        dampingFactor={0.12}
        rotateSpeed={0.6}
        zoomSpeed={0.8}
        minDistance={10}
        maxDistance={100}
        enablePan
      />
    </>
  );
}

// ── Main component ──────────────────────────────────────────────────
// Eagerly build sim so it's available on first render (no DOM needed)
const initialSim = buildSim3D();

export default function KnowledgeGraph() {
  const simRef = useRef<{ nodes: SimNode[]; edges: SimEdge[] }>(initialSim);

  const [hoveredNode, setHoveredNode] = useState<SimNode | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const [selectedNode, setSelectedNode] = useState<SimNode | null>(null);
  const [typeFilter, setTypeFilter] = useState<Record<NodeType, boolean>>(TYPE_FILTER_DEFAULT);

  const statsText = `${kgNodes.length} nodes · ${kgEdges.length} edges · W2RKG 3D`;

  const resetView = () => {
    // OrbitControls auto-resets aren't easy from outside; reheat recenters naturally
  };

  const reheat = () => {
    const fn = (window as unknown as Record<string, () => void>).__kgReheat;
    if (fn) fn();
    setSelectedNode(null);
  };

  const handleClickNode = useCallback((node: SimNode) => {
    setSelectedNode((prev) => prev?.id === node.id ? null : node);
  }, []);

  const connectedEdges = useMemo(() => {
    const focus = selectedNode || hoveredNode;
    if (!focus || !simRef.current) return [];
    return simRef.current.edges.filter((e) => e.source.id === focus.id || e.target.id === focus.id);
  }, [selectedNode, hoveredNode]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: '#050a08' }}>
      {/* Header bar */}
      <div style={{
        padding: '16px 24px',
        borderBottom: '1px solid rgba(82,183,136,0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexShrink: 0,
        background: 'rgba(5, 10, 8, 0.95)',
        zIndex: 10,
      }}>
        <div>
          <h2 style={{ fontFamily: 'Outfit, sans-serif', fontSize: 18, fontWeight: 700, color: '#e8e4dc', margin: 0, letterSpacing: '-0.3px' }}>
            Waste-to-Resource Knowledge Graph
          </h2>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: 'rgba(255,255,255,0.3)', marginTop: 2 }}>
            {statsText} · 3D Force-Directed
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          {/* Type filters */}
          <div style={{ display: 'flex', gap: 8 }}>
            {LEGEND_ITEMS.map(({ type, label }) => {
              const c = nodeColors[type];
              const active = typeFilter[type];
              return (
                <button
                  key={type}
                  onClick={() => setTypeFilter((f) => ({ ...f, [type]: !f[type] }))}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '5px 10px',
                    borderRadius: 6,
                    border: `1px solid ${active ? c.stroke + '55' : 'rgba(255,255,255,0.08)'}`,
                    background: active ? c.stroke + '12' : 'rgba(255,255,255,0.03)',
                    cursor: 'pointer',
                    outline: 'none',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <div style={{ width: 7, height: 7, borderRadius: '50%', background: active ? c.stroke : 'rgba(255,255,255,0.15)' }} />
                  <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: active ? c.text : 'rgba(255,255,255,0.3)', fontWeight: active ? 600 : 400 }}>
                    {label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Controls */}
          <div style={{ display: 'flex', gap: 6 }}>
            {[
              { label: 'Reheat', fn: reheat },
            ].map(({ label, fn }) => (
              <button
                key={label}
                onClick={fn}
                style={{
                  padding: '5px 12px',
                  borderRadius: 6,
                  border: '1px solid rgba(82,183,136,0.2)',
                  background: 'rgba(82,183,136,0.06)',
                  color: 'rgba(255,255,255,0.5)',
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 12,
                  cursor: 'pointer',
                  outline: 'none',
                  transition: 'all 0.15s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#52b788'; e.currentTarget.style.borderColor = 'rgba(82,183,136,0.4)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; e.currentTarget.style.borderColor = 'rgba(82,183,136,0.2)'; }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3D Canvas area */}
      <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
          <Canvas
            camera={{ position: [0, 0, 45], fov: 55, near: 0.1, far: 500 }}
            style={{ background: '#050a08' }}
            gl={{ antialias: true, alpha: false }}
            onPointerMissed={() => setSelectedNode(null)}
          >
            <fog attach="fog" args={['#050a08', 55, 130]} />
            <GraphScene
              typeFilter={typeFilter}
              selectedNode={selectedNode}
              hoveredNode={hoveredNode}
              onHoverNode={(node, pos) => { setHoveredNode(node); setTooltipPos(pos); }}
              onUnhoverNode={() => setHoveredNode(null)}
              onClickNode={handleClickNode}
              simRef={simRef}
            />
          </Canvas>

          {/* Tooltip overlay */}
          {hoveredNode && !selectedNode && (
            <NodeTooltip node={hoveredNode} pos={tooltipPos} />
          )}

          {/* Hint */}
          <div style={{
            position: 'absolute',
            bottom: 16,
            left: '50%',
            transform: 'translateX(-50%)',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: 11,
            color: 'rgba(255,255,255,0.2)',
            pointerEvents: 'none',
            whiteSpace: 'nowrap',
          }}>
            Left-drag to orbit · Right-drag to pan · Scroll to zoom · Click node to inspect
          </div>
        </div>

        {/* Detail panel (selected node) */}
        {selectedNode && (
          <div style={{
            width: 280,
            flexShrink: 0,
            background: '#0a1210',
            borderLeft: '1px solid rgba(82,183,136,0.12)',
            overflowY: 'auto',
            padding: '20px 18px',
            animation: 'slideIn 0.15s ease',
          }}>
            <button
              onClick={() => setSelectedNode(null)}
              style={{
                float: 'right',
                background: 'transparent',
                border: 'none',
                color: 'rgba(255,255,255,0.3)',
                cursor: 'pointer',
                fontSize: 18,
                lineHeight: 1,
                padding: 0,
              }}
            >
              ×
            </button>

            {(() => {
              const c = nodeColors[selectedNode.type];
              const typeLabel: Record<NodeType, string> = { waste: 'Waste Input', process: 'Processing Step', resource: 'Resource Output', industry: 'Industry End-Use' };
              const inputs = connectedEdges.filter((e) => e.target.id === selectedNode.id);
              const outputs = connectedEdges.filter((e) => e.source.id === selectedNode.id);
              return (
                <>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: `${c.stroke}15`, border: `1px solid ${c.stroke}33`, borderRadius: 100, padding: '2px 8px', marginBottom: 10 }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: c.stroke }} />
                    <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 10, color: c.text, textTransform: 'uppercase', letterSpacing: '0.8px', fontWeight: 600 }}>
                      {typeLabel[selectedNode.type]}
                    </span>
                  </div>

                  <h3 style={{ fontFamily: 'Outfit, sans-serif', fontSize: 17, fontWeight: 700, color: '#e8e4dc', margin: '0 0 4px', lineHeight: 1.2 }}>
                    {selectedNode.label}
                  </h3>

                  {selectedNode.subtitle && (
                    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: c.text, marginBottom: 12 }}>
                      {selectedNode.subtitle}
                    </div>
                  )}

                  {selectedNode.description && (
                    <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12.5, color: 'rgba(255,255,255,0.5)', lineHeight: 1.65, marginBottom: 18 }}>
                      {selectedNode.description}
                    </p>
                  )}

                  <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                    <div style={{ flex: 1, background: '#111a16', border: '1px solid rgba(82,183,136,0.1)', borderRadius: 7, padding: '8px 10px', textAlign: 'center' }}>
                      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 16, fontWeight: 700, color: c.stroke }}>{inputs.length}</div>
                      <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 10, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Inputs</div>
                    </div>
                    <div style={{ flex: 1, background: '#111a16', border: '1px solid rgba(82,183,136,0.1)', borderRadius: 7, padding: '8px 10px', textAlign: 'center' }}>
                      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 16, fontWeight: 700, color: c.stroke }}>{outputs.length}</div>
                      <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 10, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Outputs</div>
                    </div>
                  </div>

                  {inputs.length > 0 && (
                    <div style={{ marginBottom: 14 }}>
                      <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 10, color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 6 }}>← Receives from</div>
                      {inputs.map((e, i) => (
                        <button
                          key={i}
                          onClick={() => setSelectedNode(e.source)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            width: '100%',
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(255,255,255,0.06)',
                            borderRadius: 6,
                            padding: '7px 10px',
                            marginBottom: 4,
                            cursor: 'pointer',
                            textAlign: 'left',
                            transition: 'background 0.1s',
                            outline: 'none',
                          }}
                          onMouseEnter={(el) => el.currentTarget.style.background = 'rgba(255,255,255,0.07)'}
                          onMouseLeave={(el) => el.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                        >
                          <div style={{ width: 7, height: 7, borderRadius: '50%', background: nodeColors[e.source.type].stroke, flexShrink: 0 }} />
                          <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.6)', flex: 1 }}>{e.source.label}</span>
                          {e.label && <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: 'rgba(255,255,255,0.2)' }}>{e.label}</span>}
                        </button>
                      ))}
                    </div>
                  )}

                  {outputs.length > 0 && (
                    <div>
                      <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 10, color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 6 }}>→ Feeds into</div>
                      {outputs.map((e, i) => (
                        <button
                          key={i}
                          onClick={() => setSelectedNode(e.target)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            width: '100%',
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(255,255,255,0.06)',
                            borderRadius: 6,
                            padding: '7px 10px',
                            marginBottom: 4,
                            cursor: 'pointer',
                            textAlign: 'left',
                            transition: 'background 0.1s',
                            outline: 'none',
                          }}
                          onMouseEnter={(el) => el.currentTarget.style.background = 'rgba(255,255,255,0.07)'}
                          onMouseLeave={(el) => el.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                        >
                          <div style={{ width: 7, height: 7, borderRadius: '50%', background: nodeColors[e.target.type].stroke, flexShrink: 0 }} />
                          <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.6)', flex: 1 }}>{e.target.label}</span>
                          {e.label && <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: 'rgba(255,255,255,0.2)' }}>{e.label}</span>}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              );
            })()}
          </div>
        )}
      </div>

      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(12px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
