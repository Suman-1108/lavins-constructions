'use client';

import React, { Suspense } from 'react';
import { Gltf } from '@react-three/drei';
import { LuxuryVillaModel } from './LuxuryVillaModel';

interface GlbModelWrapperProps {
  modelUrl?: string;
  nightMode?: boolean;
  autoRotate?: boolean;
}

export function GlbModelWrapper({
  modelUrl,
  nightMode = false,
  autoRotate = true,
}: GlbModelWrapperProps) {
  const isExternalGlb =
    Boolean(modelUrl) &&
    !modelUrl!.startsWith('procedural:') &&
    (modelUrl!.endsWith('.glb') || modelUrl!.endsWith('.gltf') || modelUrl!.startsWith('http'));

  if (isExternalGlb && modelUrl) {
    return (
      <Suspense fallback={<LuxuryVillaModel nightMode={nightMode} autoRotate={autoRotate} />}>
        <Gltf src={modelUrl} castShadow receiveShadow />
      </Suspense>
    );
  }

  return (
    <LuxuryVillaModel
      nightMode={nightMode}
      autoRotate={autoRotate}
      pointerParallax={!autoRotate}
    />
  );
}
