import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function ParticleField({ count, reducedMotion }) {
  const pointsRef = useRef(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const r = 4.5 + Math.random() * 11;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi) - 2;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (reducedMotion || !pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.035;
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      state.pointer.y * 0.12,
      0.04
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#67e8f9"
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function HeroSculpture({ isMobile, reducedMotion }) {
  const groupRef = useRef(null);
  const outerCageRef = useRef(null);
  const ringARef = useRef(null);
  const ringBRef = useRef(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      const targetX = reducedMotion ? 0 : state.pointer.y * 0.28;
      const targetY = reducedMotion ? 0 : state.pointer.x * 0.42;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.05);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY + (reducedMotion ? 0 : t * 0.14),
        0.05
      );
    }

    if (!reducedMotion) {
      if (outerCageRef.current) {
        outerCageRef.current.rotation.y -= delta * 0.22;
        outerCageRef.current.rotation.z += delta * 0.12;
      }
      if (ringARef.current) {
        ringARef.current.rotation.z += delta * 0.35;
      }
      if (ringBRef.current) {
        ringBRef.current.rotation.z -= delta * 0.28;
      }
    }
  });

  const positionX = isMobile ? 0 : 1.75;
  const scale = isMobile ? 0.8 : 1.05;

  return (
    <Float
      speed={reducedMotion ? 0 : 1.6}
      rotationIntensity={reducedMotion ? 0 : 0.35}
      floatIntensity={reducedMotion ? 0 : 0.75}
    >
      <group ref={groupRef} position={[positionX, 0.1, 0]} scale={scale}>
        {/* Central iridescent distorted TorusKnot */}
        <mesh>
          <torusKnotGeometry args={[1.05, 0.32, isMobile ? 96 : 160, 28]} />
          <MeshDistortMaterial
            color="#4f46e5"
            emissive="#3b0764"
            emissiveIntensity={0.65}
            metalness={0.88}
            roughness={0.14}
            distort={reducedMotion ? 0 : 0.22}
            speed={reducedMotion ? 0 : 2.1}
          />
        </mesh>

        {/* Outer holographic geodesic cage */}
        <mesh ref={outerCageRef} scale={2.15}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#06b6d4"
            emissiveIntensity={0.75}
            wireframe
            transparent
            opacity={0.28}
          />
        </mesh>

        {/* Glowing neon orbital ring A */}
        <mesh ref={ringARef} rotation={[Math.PI / 2.6, 0.35, 0]}>
          <torusGeometry args={[2.35, 0.024, 16, 100]} />
          <meshStandardMaterial
            color="#a855f7"
            emissive="#a855f7"
            emissiveIntensity={1.6}
          />
        </mesh>

        {/* Glowing neon orbital ring B */}
        <mesh ref={ringBRef} rotation={[-Math.PI / 3.2, -0.45, 0]}>
          <torusGeometry args={[2.75, 0.018, 16, 100]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={1.5}
          />
        </mesh>

        {/* Floating accent crystals */}
        <mesh position={[2.1, 1.15, -0.5]}>
          <octahedronGeometry args={[0.18, 0]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={1.4}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
        <mesh position={[-2.15, -1.0, 0.6]}>
          <octahedronGeometry args={[0.15, 0]} />
          <meshStandardMaterial
            color="#c084fc"
            emissive="#8b5cf6"
            emissiveIntensity={1.4}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
      </group>
    </Float>
  );
}

function CameraRig({ reducedMotion }) {
  useFrame((state) => {
    if (reducedMotion) return;
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      state.pointer.x * 0.55,
      0.04
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      state.pointer.y * 0.38,
      0.04
    );
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroCanvas({ isMobile, reducedMotion, dpr }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.8], fov: 46 }}
      dpr={dpr}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <fog attach="fog" args={['#020205', 6.5, 18]} />
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 5, 4]} intensity={1.4} color="#e0e7ff" />
      <pointLight position={[4, 2, 3]} intensity={3.2} color="#8b5cf6" distance={14} />
      <pointLight position={[-4, -2, 3]} intensity={3.0} color="#06b6d4" distance={14} />
      <pointLight position={[0, 4, -2]} intensity={2.2} color="#3b82f6" distance={14} />

      <HeroSculpture isMobile={isMobile} reducedMotion={reducedMotion} />
      <ParticleField count={isMobile ? 220 : 520} reducedMotion={reducedMotion} />
      <Sparkles
        count={isMobile ? 28 : 75}
        scale={[11, 7, 6]}
        size={isMobile ? 1.8 : 2.6}
        speed={reducedMotion ? 0 : 0.35}
        opacity={0.7}
        color="#a855f7"
      />
      <CameraRig reducedMotion={reducedMotion} />
    </Canvas>
  );
}
