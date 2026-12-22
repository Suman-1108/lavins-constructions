'use client';

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { InteriorRoom3D } from '@/models/InteriorRoom3D';
import type { MaterialFinish } from '@/types';

interface InteriorCanvasProps {
  wallFinish: MaterialFinish;
  floorFinish: MaterialFinish;
  furnitureFinish: MaterialFinish;
  lightingMode: 'day' | 'warm' | 'night';
  category: string;
  paused: boolean;
  isMobile: boolean;
}

export function InteriorCanvas({
  wallFinish,
  floorFinish,
  furnitureFinish,
  lightingMode,
  category,
  paused,
  isMobile,
}: InteriorCanvasProps) {
  const bg = lightingMode === 'night' ? '#12151C' : lightingMode === 'warm' ? '#EAE3DA' : '#F3F4F6';

  return (
    <Canvas
      shadows
      dpr={isMobile ? [1, 1.35] : [1, 1.75]}
      frameloop={paused ? 'demand' : 'always'}
      camera={{ position: [4.2, 2.2, 4.8], fov: 46, near: 0.1, far: 60 }}
      gl={{ antialias: true }}
    >
      <color attach="background" args={[bg]} />
      <InteriorRoom3D
        wallFinish={wallFinish}
        floorFinish={floorFinish}
        furnitureFinish={furnitureFinish}
        lightingMode={lightingMode}
        category={category}
      />
    </Canvas>
  );
}
