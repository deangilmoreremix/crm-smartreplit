import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerformanceMonitor } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Decorative 3D "connected contacts" network. It shows no data and makes no claims:
 * it is an abstract illustration of linked records. Loaded lazily by ContactNetworkHero.
 */
const NODE_COUNT = 42;

const buildNetwork = () => {
  // Fibonacci sphere so nodes are evenly spread
  const pts: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < NODE_COUNT; i++) {
    const y = 1 - (i / (NODE_COUNT - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = golden * i;
    pts.push(new THREE.Vector3(Math.cos(t) * r, y, Math.sin(t) * r).multiplyScalar(2.1));
  }
  // Link each node to its 2 nearest neighbours
  const seg: number[] = [];
  pts.forEach((p, i) => {
    pts
      .map((q, j) => ({ j, d: p.distanceToSquared(q) }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2)
      .forEach((o) => seg.push(p.x, p.y, p.z, pts[o.j].x, pts[o.j].y, pts[o.j].z));
  });
  return { pts, lines: new Float32Array(seg) };
};

function Network() {
  const group = useRef<THREE.Group>(null);
  const { pts, lines } = useMemo(buildNetwork, []);
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(lines, 3));
    return g;
  }, [lines]);
  useFrame((_, dt) => {
    if (group.current) group.current.rotation.y += dt * 0.12;
  });
  return (
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.4}>
      <group ref={group}>
        <lineSegments geometry={geometry}>
          <lineBasicMaterial color="#6366f1" transparent opacity={0.35} />
        </lineSegments>
        {pts.map((p, i) => (
          <mesh key={i} position={p}>
            <sphereGeometry args={[i % 7 === 0 ? 0.13 : 0.08, 12, 12]} />
            <meshBasicMaterial color={i % 7 === 0 ? '#2563eb' : '#818cf8'} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

export default function ContactNetwork3D({ active }: { active: boolean }) {
  const [dpr, setDpr] = useState(1.5);
  return (
    <Canvas
      // Render only while visible; "never" stops the loop when scrolled away or tab hidden
      frameloop={active ? 'always' : 'never'}
      dpr={dpr}
      camera={{ position: [0, 0, 7], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
    >
      <PerformanceMonitor onDecline={() => setDpr(1)}>
        <Network />
      </PerformanceMonitor>
    </Canvas>
  );
}
