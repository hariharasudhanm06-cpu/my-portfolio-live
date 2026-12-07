import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshWobbleMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

const PALETTES = {
  violet: { primary: '#8b5cf6', secondary: '#c084fc', light: '#a855f7' },
  blue: { primary: '#3b82f6', secondary: '#60a5fa', light: '#2563eb' },
  cyan: { primary: '#06b6d4', secondary: '#22d3ee', light: '#67e8f9' },
};

function FloatingShapesGroup({ mode, paletteKey, reducedMotion }) {
  const clusterRef = useRef(null);
  const palette = PALETTES[paletteKey] || PALETTES.violet;
  const isWireframe = mode === 'wireframe';
  const speedMul = mode === 'orbit' ? 1.35 : 0.85;

  useFrame((state, delta) => {
    if (!clusterRef.current) return;
    if (!reducedMotion) {
      clusterRef.current.rotation.y += delta * 0.2 * speedMul;
      clusterRef.current.rotation.x = THREE.MathUtils.lerp(
        clusterRef.current.rotation.x,
        state.pointer.y * 0.35,
        0.05
      );
      clusterRef.current.rotation.z = THREE.MathUtils.lerp(
        clusterRef.current.rotation.z,
        -state.pointer.x * 0.25,
        0.05
      );
    }
  });

  return (
    <group ref={clusterRef}>
      {/* Center Core */}
      <Float speed={reducedMotion ? 0 : 1.8} floatIntensity={0.7}>
        <mesh>
          <icosahedronGeometry args={[1.05, 1]} />
          <MeshWobbleMaterial
            color={palette.primary}
            emissive={palette.primary}
            emissiveIntensity={0.65}
            metalness={0.8}
            roughness={0.18}
            factor={reducedMotion ? 0 : mode === 'core' ? 0.55 : 0.2}
            speed={reducedMotion ? 0 : 2.2}
            wireframe={isWireframe}
          />
        </mesh>
      </Float>

      {/* Orbiting Torus */}
      <Float speed={reducedMotion ? 0 : 2.1} floatIntensity={0.6}>
        <mesh position={[-2.1, 0.85, -0.4]} rotation={[0.6, 0.5, 0]}>
          <torusGeometry args={[0.52, 0.16, 18, 48]} />
          <meshStandardMaterial
            color={palette.secondary}
            emissive={palette.light}
            emissiveIntensity={0.8}
            metalness={0.85}
            roughness={0.15}
            wireframe={isWireframe}
          />
        </mesh>
      </Float>

      {/* Orbiting Octahedron */}
      <Float speed={reducedMotion ? 0 : 2.4} floatIntensity={0.8}>
        <mesh position={[2.15, -0.7, 0.45]}>
          <octahedronGeometry args={[0.62, 0]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#06b6d4"
            emissiveIntensity={0.85}
            metalness={0.85}
            roughness={0.15}
            wireframe={isWireframe}
          />
        </mesh>
      </Float>

      {/* Floating Dodecahedron */}
      <Float speed={reducedMotion ? 0 : 1.7} floatIntensity={0.65}>
        <mesh position={[1.85, 1.1, -0.8]}>
          <dodecahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial
            color="#a855f7"
            emissive="#8b5cf6"
            emissiveIntensity={0.75}
            metalness={0.85}
            roughness={0.2}
            wireframe={isWireframe}
          />
        </mesh>
      </Float>

      {/* Outer Halo Ring */}
      <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
        <torusGeometry args={[2.5, 0.02, 16, 100]} />
        <meshStandardMaterial
          color={palette.secondary}
          emissive={palette.secondary}
          emissiveIntensity={1.5}
        />
      </mesh>
    </group>
  );
}

function LabCameraRig({ reducedMotion }) {
  useFrame((state) => {
    if (reducedMotion) return;
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      state.pointer.x * 0.75,
      0.04
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      state.pointer.y * 0.5,
      0.04
    );
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function CreativeCanvas({ mode, paletteKey, isMobile, reducedMotion, dpr }) {
  const palette = PALETTES[paletteKey] || PALETTES.violet;

  return (
    <Canvas
      camera={{ position: [0, 0, 6.2], fov: 46 }}
      dpr={dpr}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 4, 4]} intensity={2.8} color={palette.primary} />
      <pointLight position={[-4, -3, 3]} intensity={2.6} color="#22d3ee" />
      <FloatingShapesGroup
        mode={mode}
        paletteKey={paletteKey}
        reducedMotion={reducedMotion}
      />
      <Sparkles
        count={isMobile ? 25 : 65}
        scale={[8, 5, 4]}
        size={2.3}
        speed={reducedMotion ? 0 : 0.45}
        color={palette.secondary}
      />
      <LabCameraRig reducedMotion={reducedMotion} />
    </Canvas>
  );
}
