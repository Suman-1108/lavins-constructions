'use client';

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import { GlbModelWrapper } from '@/models/GlbModelWrapper';
import { InteriorRoom3D } from '@/models/InteriorRoom3D';

interface ProjectModelCanvasProps {
  modelUrl: string;
  nightMode: boolean;
  paused: boolean;
  isMobile: boolean;
}

export function ProjectModelCanvas({
  modelUrl,
  nightMode,
  paused,
  isMobile,
}: ProjectModelCanvasProps) {
  const isInterior = modelUrl === 'procedural:interior-room';
  const bg = nightMode ? '#141923' : '#F4F5F7';

  return (
    <Canvas
      shadows
      dpr={isMobile ? [1, 1.35] : [1, 1.75]}
      frameloop={paused ? 'demand' : 'always'}
      camera={{ position: isInterior ? [4.2, 2.2, 4.8] : [10, 5.2, 11], fov: 40 }}
      gl={{ antialias: true }}
    >
      <color attach="background" args={[bg]} />
      <Environment preset={nightMode ? 'night' : 'city'} environmentIntensity={0.5} />

      {isInterior ? (
        <InteriorRoom3D
          wallFinish="Ivory"
          floorFinish="White marble"
          furnitureFinish="Walnut"
          lightingMode={nightMode ? 'night' : 'day'}
          category="Living Room"
        />
      ) : (
        <>
          <ambientLight intensity={nightMode ? 0.3 : 0.72} />
          <directionalLight position={[12, 16, 10]} intensity={nightMode ? 0.5 : 1.4} castShadow />
          <GlbModelWrapper modelUrl={modelUrl} nightMode={nightMode} autoRotate />
          <OrbitControls enablePan={false} maxPolarAngle={Math.PI / 2.05} />
        </>
      )}
    </Canvas>
  );
}
