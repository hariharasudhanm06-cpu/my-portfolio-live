import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function SkillMesh({ shape, color, active, reducedMotion }) {
  const meshRef = useRef(null);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    if (!reducedMotion) {
      meshRef.current.rotation.y += delta * (active ? 1.5 : 0.65);
      meshRef.current.rotation.x += delta * 0.3;
    }
    const targetScale = active ? 1.24 : 1;
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);
  });

  const renderGeometry = () => {
    switch (shape) {
      case 'octahedron':
        return <octahedronGeometry args={[0.92, 0]} />;
      case 'torus':
        return <torusGeometry args={[0.75, 0.25, 20, 48]} />;
      case 'icosahedron':
        return <icosahedronGeometry args={[0.9, 0]} />;
      case 'torusKnot':
        return <torusKnotGeometry args={[0.68, 0.2, 96, 18]} />;
      case 'box':
        return <boxGeometry args={[1.25, 1.25, 1.25]} />;
      case 'dodecahedron':
      default:
        return <dodecahedronGeometry args={[0.88, 0]} />;
    }
  };

  return (
    <Float speed={reducedMotion ? 0 : 2} rotationIntensity={0.4} floatIntensity={0.55}>
      <group>
        <mesh ref={meshRef}>
          {renderGeometry()}
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={active ? 0.9 : 0.45}
            metalness={0.82}
            roughness={0.18}
          />
        </mesh>
        <mesh scale={1.35} rotation={[Math.PI / 4, Math.PI / 6, 0]}>
          <torusGeometry args={[1.18, 0.018, 12, 64]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.2} />
        </mesh>
        <Html position={[0, -1.75, 0]} center distanceFactor={6}>
          <div className="skill-3d-badge" style={{ borderColor: color }}>
            ACTIVE 3D NODE
          </div>
        </Html>
      </group>
    </Float>
  );
}

export default function SkillsCanvas({ activeSkill, isMobile, reducedMotion, dpr }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 44 }}
      dpr={dpr}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.55} />
      <pointLight position={[4, 4, 4]} intensity={2.4} color="#8b5cf6" />
      <pointLight position={[-4, -3, 3]} intensity={2.2} color="#22d3ee" />
      <SkillMesh
        shape={activeSkill.shape}
        color={activeSkill.color}
        active
        reducedMotion={reducedMotion}
      />
      <Sparkles
        count={isMobile ? 16 : 36}
        scale={[5, 4, 3]}
        size={2}
        speed={reducedMotion ? 0 : 0.4}
        color={activeSkill.color}
      />
    </Canvas>
  );
}
