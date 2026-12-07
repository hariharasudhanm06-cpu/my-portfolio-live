import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import CanvasErrorBoundary from './CanvasErrorBoundary';
import { PORTFOLIO_CONFIG } from '../data/portfolioData';
import './LoadingIntro.css';

function RotatingLogoCore({ reducedMotion }) {
  const coreRef = useRef(null);
  const ringRef = useRef(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 1.4;
      coreRef.current.rotation.x += delta * 0.65;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 1.1;
      ringRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 1.5) * 0.45;
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 2.2} rotationIntensity={0.4} floatIntensity={0.5}>
      <group>
        <mesh ref={coreRef}>
          <octahedronGeometry args={[1.05, 0]} />
          <meshStandardMaterial
            color="#8b5cf6"
            emissive="#3b82f6"
            emissiveIntensity={1.1}
            metalness={0.8}
            roughness={0.18}
            wireframe
          />
        </mesh>
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.68, 0]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#06b6d4"
            emissiveIntensity={1.5}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
        <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[1.55, 0.035, 16, 64]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={1.4}
          />
        </mesh>
      </group>
    </Float>
  );
}

function FallbackLogoSvg() {
  return (
    <svg className="loader-fallback-svg" viewBox="0 0 120 120" fill="none">
      <polygon
        points="60,12 104,42 88,96 32,96 16,42"
        stroke="url(#loaderGrad)"
        strokeWidth="2.5"
        fill="rgba(139,92,246,0.12)"
      />
      <circle cx="60" cy="58" r="22" stroke="#22d3ee" strokeWidth="2" />
      <defs>
        <linearGradient id="loaderGrad" x1="0" y1="0" x2="120" y2="120">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function LoadingIntro({ onComplete, reducedMotion }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const duration = reducedMotion ? 450 : 1450;
    const start = performance.now();
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Smooth easeOutCubic progression
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        setTimeout(() => onComplete(), 450);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete, reducedMotion]);

  const handleSkip = () => {
    setExiting(true);
    setTimeout(() => onComplete(), 250);
  };

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          className="loading-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, filter: 'blur(10px)' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="loader-aura" aria-hidden="true" />

          <div className="loader-stage">
            <div className="loader-3d-wrap">
              <CanvasErrorBoundary fallback={<FallbackLogoSvg />}>
                <Canvas
                  camera={{ position: [0, 0, 4.4], fov: 45 }}
                  dpr={[1, 1.5]}
                  gl={{ antialias: true, alpha: true }}
                >
                  <ambientLight intensity={0.6} />
                  <pointLight position={[3, 3, 3]} intensity={2.2} color="#a855f7" />
                  <pointLight position={[-3, -2, 3]} intensity={2} color="#22d3ee" />
                  <RotatingLogoCore reducedMotion={reducedMotion} />
                </Canvas>
              </CanvasErrorBoundary>
            </div>

            <div className="loader-brand">
              <span className="loader-name">{PORTFOLIO_CONFIG.developerName}</span>
              <span className="loader-sub">INITIALIZING 3D EXPERIENCE</span>
            </div>

            <div className="loader-meter-wrap" aria-label={`Loading ${progress}%`}>
              <div className="loader-percentage">{String(progress).padStart(2, '0')}%</div>
              <div className="loader-bar-track">
                <div className="loader-bar-fill" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <button type="button" className="loader-skip" onClick={handleSkip}>
              Skip Intro
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
