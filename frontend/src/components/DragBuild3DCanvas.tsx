'use client';

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { ArchitecturalBuild3D } from '@/models/ArchitecturalBuild3D';

interface DragBuild3DCanvasProps {
  progress: number;
  autoRotate: boolean;
  paused: boolean;
  isMobile: boolean;
}

export function DragBuild3DCanvas({
  progress,
  autoRotate,
  paused,
  isMobile,
}: DragBuild3DCanvasProps) {
  return (
    <Canvas
      shadows
      dpr={isMobile ? [1, 1.4] : [1, 2]}
      frameloop={paused ? 'demand' : 'always'}
      camera={{ position: [10.8, 5.8, 12.0], fov: 36, near: 0.1, far: 100 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
    >
      <color attach="background" args={['#121417']} />
      <fog attach="fog" args={['#121417', 24, 52]} />
      <ArchitecturalBuild3D targetProgress={progress} autoRotate={autoRotate} />
    </Canvas>
  );
}
