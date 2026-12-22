'use client';

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { ConstructionSequenceScene } from '@/models/ConstructionSequenceScene';

interface ConstructionSequenceCanvasProps {
  progress: number;
  paused: boolean;
  isMobile: boolean;
}

export function ConstructionSequenceCanvas({
  progress,
  paused,
  isMobile,
}: ConstructionSequenceCanvasProps) {
  const isEvening = progress > 0.85;
  const bg = isEvening ? '#181E2B' : '#F4F4F2';

  return (
    <Canvas
      shadows
      dpr={isMobile ? [1, 1.35] : [1, 1.75]}
      frameloop={paused ? 'demand' : 'always'}
      camera={{ position: [11, 7.5, 11.5], fov: 40, near: 0.1, far: 120 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
    >
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={[bg, 22, 48]} />
      <ConstructionSequenceScene progress={progress} showLabels={!isMobile} />
    </Canvas>
  );
}
