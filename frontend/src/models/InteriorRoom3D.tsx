'use client';

import React, { useMemo } from 'react';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { MATERIAL_FINISHES } from '@/lib/constants';
import type { MaterialFinish } from '@/types';
import {
  getConcreteTexture,
  getMarbleTexture,
  getWoodTexture,
} from './ProceduralTextures';

interface InteriorRoom3DProps {
  wallFinish: MaterialFinish;
  floorFinish: MaterialFinish;
  furnitureFinish: MaterialFinish;
  lightingMode: 'day' | 'warm' | 'night';
  category: string;
}

function getFinishMeta(name: MaterialFinish) {
  return MATERIAL_FINISHES.find((m) => m.name === name) || MATERIAL_FINISHES[0];
}

export function InteriorRoom3D({
  wallFinish,
  floorFinish,
  furnitureFinish,
  lightingMode,
  category,
}: InteriorRoom3DProps) {
  const teakTex = useMemo(() => getWoodTexture('teak'), []);
  const walnutTex = useMemo(() => getWoodTexture('walnut'), []);
  const marbleTex = useMemo(() => getMarbleTexture(), []);
  const concreteTex = useMemo(() => getConcreteTexture('light'), []);

  const resolveMap = (finish: MaterialFinish) => {
    if (finish === 'Natural wood') return teakTex;
    if (finish === 'Walnut') return walnutTex;
    if (finish === 'White marble') return marbleTex;
    if (finish === 'Grey concrete') return concreteTex;
    return undefined;
  };

  const wallMeta = getFinishMeta(wallFinish);
  const floorMeta = getFinishMeta(floorFinish);
  const furnMeta = getFinishMeta(furnitureFinish);

  const wallMap = resolveMap(wallFinish);
  const floorMap = resolveMap(floorFinish);
  const furnMap = resolveMap(furnitureFinish);

  const ambientIntensity =
    lightingMode === 'day' ? 0.85 : lightingMode === 'warm' ? 0.55 : 0.25;
  const coveIntensity =
    lightingMode === 'day' ? 0.5 : lightingMode === 'warm' ? 2.2 : 3.1;
  const coveColor =
    lightingMode === 'day' ? '#FFF8EE' : lightingMode === 'warm' ? '#FFC478' : '#FFB163';

  return (
    <>
      <ambientLight intensity={ambientIntensity} />
      <directionalLight
        position={[6, 8, 6]}
        intensity={lightingMode === 'day' ? 1.35 : lightingMode === 'warm' ? 0.65 : 0.2}
        color={lightingMode === 'day' ? '#FFFFFF' : '#FFD4A6'}
        castShadow
      />
      <pointLight position={[0, 2.55, 0]} intensity={coveIntensity} distance={10} color={coveColor} />
      <pointLight position={[-1.8, 2.2, -1.6]} intensity={coveIntensity * 0.6} distance={7} color={coveColor} />

      <OrbitControls
        enablePan={false}
        minDistance={3.4}
        maxDistance={8.5}
        maxPolarAngle={Math.PI / 2.05}
        minPolarAngle={0.35}
        target={[0, 1.0, 0]}
      />

      <group position={[0, -1.1, 0]}>
        {/* Flooring */}
        <mesh receiveShadow position={[0, 0, 0]}>
          <boxGeometry args={[7.6, 0.14, 6.4]} />
          <meshStandardMaterial
            color={floorMap ? '#FFFFFF' : floorMeta.hex}
            map={floorMap}
            roughness={floorMeta.roughness}
            metalness={floorMeta.metalness}
          />
        </mesh>

        {/* Back Wall */}
        <mesh receiveShadow position={[0, 1.65, -3.1]}>
          <boxGeometry args={[7.6, 3.2, 0.18]} />
          <meshStandardMaterial
            color={wallMap ? '#FFFFFF' : wallMeta.hex}
            map={wallMap}
            roughness={wallMeta.roughness}
          />
        </mesh>

        {/* Left Wall with Architectural Window Opening Frame */}
        <mesh receiveShadow position={[-3.7, 1.65, 0]}>
          <boxGeometry args={[0.18, 3.2, 6.4]} />
          <meshStandardMaterial
            color={wallMap ? '#FFFFFF' : wallMeta.hex}
            map={wallMap}
            roughness={wallMeta.roughness}
          />
        </mesh>
        {/* Window Glass Panel on Left Wall */}
        <mesh position={[-3.58, 1.65, 0.2]}>
          <boxGeometry args={[0.04, 1.9, 2.8]} />
          <meshPhysicalMaterial
            color={lightingMode === 'night' ? '#162133' : '#CFE6F7'}
            emissive={lightingMode === 'day' ? '#DDEEFF' : '#080D18'}
            emissiveIntensity={lightingMode === 'day' ? 0.35 : 0.15}
            roughness={0.1}
            transparent
            opacity={0.78}
          />
        </mesh>

        {/* False Ceiling with Recessed Cove Light Frame */}
        <mesh position={[0, 3.22, 0]}>
          <boxGeometry args={[7.6, 0.14, 6.4]} />
          <meshStandardMaterial color="#F7F6F3" roughness={0.65} />
        </mesh>
        <mesh position={[0, 3.1, 0]}>
          <boxGeometry args={[5.4, 0.08, 4.4]} />
          <meshStandardMaterial
            color="#FFFFFF"
            emissive={coveColor}
            emissiveIntensity={lightingMode === 'day' ? 0.25 : 0.95}
          />
        </mesh>

        {/* Feature Fluted Accent Wall / TV / Headboard Backdrop */}
        <mesh castShadow receiveShadow position={[0.4, 1.6, -2.96]}>
          <boxGeometry args={[3.4, 2.7, 0.08]} />
          <meshStandardMaterial
            color={furnMap ? '#FFFFFF' : furnMeta.hex}
            map={furnMap}
            roughness={furnMeta.roughness}
          />
        </mesh>

        {/* Category-specific Furniture Composition */}
        {category === 'Modular Kitchen' ? (
          <group>
            {/* Back Kitchen Counter & Overhead Cabinets */}
            <mesh castShadow receiveShadow position={[0.2, 0.5, -2.55]}>
              <boxGeometry args={[4.4, 0.9, 0.78]} />
              <meshStandardMaterial
                color={furnMap ? '#FFFFFF' : furnMeta.hex}
                map={furnMap}
                roughness={furnMeta.roughness}
              />
            </mesh>
            <mesh position={[0.2, 0.98, -2.55]}>
              <boxGeometry args={[4.45, 0.06, 0.82]} />
              <meshStandardMaterial map={marbleTex} roughness={0.2} />
            </mesh>
            <mesh castShadow position={[0.2, 2.35, -2.72]}>
              <boxGeometry args={[4.4, 0.78, 0.44]} />
              <meshStandardMaterial
                color={furnMap ? '#FFFFFF' : furnMeta.hex}
                map={furnMap}
                roughness={furnMeta.roughness}
              />
            </mesh>
            {/* Kitchen Island */}
            <mesh castShadow receiveShadow position={[0.2, 0.5, -0.35]}>
              <boxGeometry args={[2.5, 0.9, 1.05]} />
              <meshStandardMaterial
                color={furnMap ? '#FFFFFF' : furnMeta.hex}
                map={furnMap}
                roughness={furnMeta.roughness}
              />
            </mesh>
            <mesh position={[0.2, 0.98, -0.35]}>
              <boxGeometry args={[2.6, 0.07, 1.15]} />
              <meshStandardMaterial map={marbleTex} roughness={0.18} />
            </mesh>
          </group>
        ) : category === 'Bedroom' || category === 'Wardrobe' ? (
          <group>
            {/* Platform Bed */}
            <mesh castShadow receiveShadow position={[0.3, 0.25, -1.65]}>
              <boxGeometry args={[2.4, 0.34, 2.5]} />
              <meshStandardMaterial
                color={furnMap ? '#FFFFFF' : furnMeta.hex}
                map={furnMap}
                roughness={furnMeta.roughness}
              />
            </mesh>
            <mesh castShadow position={[0.3, 0.52, -1.6]}>
              <boxGeometry args={[2.15, 0.24, 2.25]} />
              <meshStandardMaterial color="#F2EFEA" roughness={0.9} />
            </mesh>
            {/* Floor-to-ceiling Wardrobe on Right */}
            <mesh castShadow receiveShadow position={[2.9, 1.58, -1.5]}>
              <boxGeometry args={[0.75, 2.95, 2.8]} />
              <meshStandardMaterial
                color={furnMap ? '#FFFFFF' : furnMeta.hex}
                map={furnMap}
                roughness={furnMeta.roughness}
              />
            </mesh>
          </group>
        ) : (
          <group>
            {/* Living / Dining / Office Suite */}
            {/* TV / Media Console */}
            <mesh castShadow receiveShadow position={[0.4, 0.32, -2.65]}>
              <boxGeometry args={[2.9, 0.44, 0.5]} />
              <meshStandardMaterial
                color={furnMap ? '#FFFFFF' : furnMeta.hex}
                map={furnMap}
                roughness={furnMeta.roughness}
              />
            </mesh>
            {/* Wall-mounted Screen */}
            <mesh position={[0.4, 1.45, -2.88]}>
              <boxGeometry args={[1.85, 1.05, 0.06]} />
              <meshStandardMaterial color="#111113" roughness={0.18} metalness={0.35} />
            </mesh>
            {/* Architectural Rug */}
            <mesh receiveShadow position={[0.3, 0.08, 0.35]}>
              <boxGeometry args={[3.8, 0.02, 2.6]} />
              <meshStandardMaterial color="#E2DDD5" roughness={0.95} />
            </mesh>
            {/* Minimalist Sofa */}
            <mesh castShadow receiveShadow position={[0.3, 0.32, 1.25]}>
              <boxGeometry args={[2.9, 0.46, 0.95]} />
              <meshStandardMaterial color="#DED5C8" roughness={0.86} />
            </mesh>
            <mesh castShadow position={[0.3, 0.68, 1.62]}>
              <boxGeometry args={[2.9, 0.46, 0.22]} />
              <meshStandardMaterial color="#CFC5B7" roughness={0.86} />
            </mesh>
            {/* Center Table with Custom Finish */}
            <mesh castShadow receiveShadow position={[0.3, 0.26, 0.05]}>
              <boxGeometry args={[1.3, 0.34, 0.72]} />
              <meshStandardMaterial
                color={furnMap ? '#FFFFFF' : furnMeta.hex}
                map={furnMap}
                roughness={furnMeta.roughness}
              />
            </mesh>
            {/* Brand Red Accent Cushion */}
            <mesh castShadow position={[-0.75, 0.65, 1.38]} rotation={[0.15, 0.2, 0.08]}>
              <boxGeometry args={[0.36, 0.32, 0.14]} />
              <meshStandardMaterial color="#AC1A2D" roughness={0.82} />
            </mesh>
          </group>
        )}
      </group>
    </>
  );
}
