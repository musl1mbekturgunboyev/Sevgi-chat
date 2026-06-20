"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Starfield() {
  const ref = useRef<THREE.Points>(null);
  const count = 900;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 18 + Math.random() * 22;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = radius * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.012;
      ref.current.rotation.x += delta * 0.003;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#f3e0e8"
        transparent
        opacity={0.75}
        sizeAttenuation
      />
    </points>
  );
}

function OrbitingPair() {
  const groupRef = useRef<THREE.Group>(null);
  const sphereA = useRef<THREE.Mesh>(null);
  const sphereB = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (sphereA.current) {
      sphereA.current.position.x = Math.cos(t * 0.35) * 2.6;
      sphereA.current.position.z = Math.sin(t * 0.35) * 2.6;
      sphereA.current.position.y = Math.sin(t * 0.5) * 0.4;
    }
    if (sphereB.current) {
      sphereB.current.position.x = Math.cos(t * 0.35 + Math.PI) * 2.6;
      sphereB.current.position.z = Math.sin(t * 0.35 + Math.PI) * 2.6;
      sphereB.current.position.y = Math.sin(t * 0.5 + Math.PI) * 0.4;
    }
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={sphereA}>
        <sphereGeometry args={[0.22, 32, 32]} />
        <meshStandardMaterial
          color="#e8a0bf"
          emissive="#b5577f"
          emissiveIntensity={0.6}
          roughness={0.3}
        />
      </mesh>
      <mesh ref={sphereB}>
        <sphereGeometry args={[0.22, 32, 32]} />
        <meshStandardMaterial
          color="#d4af7f"
          emissive="#a87d4a"
          emissiveIntensity={0.6}
          roughness={0.3}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[2.6, 0.004, 8, 120]} />
        <meshBasicMaterial color="#e8a0bf" transparent opacity={0.25} />
      </mesh>
    </group>
  );
}

export default function SceneBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0.6, 6], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[3, 3, 3]} intensity={1.2} color="#e8a0bf" />
        <pointLight position={[-3, -2, -3]} intensity={0.6} color="#d4af7f" />
        <Starfield />
        <OrbitingPair />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-midnight/10 via-midnight/40 to-midnight pointer-events-none" />
    </div>
  );
}
