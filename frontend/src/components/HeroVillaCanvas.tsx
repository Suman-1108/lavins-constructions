'use client';

import React, { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import { LuxuryVillaModel } from '@/models/LuxuryVillaModel';

interface HeroVillaCanvasProps {
  nightMode: boolean;
  autoRotate: boolean;
  paused: boolean;
  isMobile: boolean;
}

export function HeroVillaCanvas({
  nightMode,
  autoRotate,
  paused,
  isMobile,
}: HeroVillaCanvasProps) {
  const bg = useMemo(() => (nightMode ? '#0D1726' : '#EBF0F5'), [nightMode]);

  return (
    <Canvas
      shadows
      dpr={isMobile ? [1, 1.35] : [1, 2]}
      frameloop={paused ? 'demand' : 'always'}
      camera={{ position: [9.4, 4.4, 12.2], fov: 37, near: 0.1, far: 100 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
    >
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={[bg, 22, 46]} />

      <ambientLight intensity={nightMode ? 0.3 : 0.72} />
      <directionalLight
        position={[12, 16, 10]}
        intensity={nightMode ? 0.45 : 1.5}
        color={nightMode ? '#8DA7D6' : '#FFFDF8'}
        castShadow
        shadow-mapSize-width={isMobile ? 512 : 1024}
        shadow-mapSize-height={isMobile ? 512 : 1024}
      />
      <directionalLight
        position={[-10, 6, -8]}
        intensity={nightMode ? 0.2 : 0.35}
        color="#DDE8F5"
      />

      <Environment preset={nightMode ? 'night' : 'city'} environmentIntensity={nightMode ? 0.35 : 0.55} />

      <LuxuryVillaModel
        nightMode={nightMode}
        autoRotate={autoRotate}
        pointerParallax={!autoRotate && !isMobile}
        scale={isMobile ? 0.85 : 0.96}
      />

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minPolarAngle={0.45}
        maxPolarAngle={Math.PI / 2.08}
      />
    </Canvas>
  );
}
