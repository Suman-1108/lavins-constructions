'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  getConcreteTexture,
  getGrassGroundTexture,
  getMarbleTexture,
  getWoodTexture,
} from './ProceduralTextures';

interface LuxuryVillaModelProps {
  nightMode?: boolean;
  autoRotate?: boolean;
  pointerParallax?: boolean;
  scale?: number;
}

export function LuxuryVillaModel({
  nightMode = false,
  autoRotate = false,
  pointerParallax = true,
  scale = 1,
}: LuxuryVillaModelProps) {
  const rootRef = useRef<THREE.Group>(null);

  const woodTex = useMemo(() => getWoodTexture('teak'), []);
  const concreteTex = useMemo(() => getConcreteTexture('light'), []);
  const darkConcreteTex = useMemo(() => getConcreteTexture('dark'), []);
  const marbleTex = useMemo(() => getMarbleTexture(), []);
  const lawnTex = useMemo(() => getGrassGroundTexture(), []);

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    if (autoRotate) {
      rootRef.current.rotation.y += delta * 0.14;
    } else if (pointerParallax) {
      const targetY = -0.42 + state.pointer.x * 0.16;
      const targetX = state.pointer.y * 0.04;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetY,
        0.04
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetX,
        0.04
      );
    }
  });

  const warmGlowIntensity = nightMode ? 2.4 : 0.35;
  const interiorEmissive = nightMode ? '#FFB86B' : '#FFF1DC';

  return (
    <group ref={rootRef} scale={scale} position={[0, -0.85, 0]}>
      {/* Site Plot & Landscaped Lawn */}
      <mesh receiveShadow position={[0, -0.06, 0]}>
        <boxGeometry args={[12.5, 0.12, 10.5]} />
        <meshStandardMaterial map={lawnTex} roughness={0.95} />
      </mesh>

      {/* Architectural Driveway & Entry Walkway Pavers */}
      <mesh receiveShadow position={[2.8, 0.01, 2.7]}>
        <boxGeometry args={[3.4, 0.04, 4.8]} />
        <meshStandardMaterial map={darkConcreteTex} roughness={0.85} />
      </mesh>
      {[-0.4, 0.55, 1.5, 2.45].map((z, idx) => (
        <mesh key={idx} receiveShadow position={[-0.7, 0.02, 2.1 + z * 0.85]}>
          <boxGeometry args={[1.5, 0.04, 0.55]} />
          <meshStandardMaterial map={concreteTex} roughness={0.8} />
        </mesh>
      ))}

      {/* Raised Plinth Base */}
      <mesh castShadow receiveShadow position={[-0.3, 0.22, -0.2]}>
        <boxGeometry args={[8.4, 0.44, 6.2]} />
        <meshStandardMaterial map={darkConcreteTex} roughness={0.82} />
      </mesh>
      {/* Plinth Step Detail */}
      <mesh receiveShadow position={[-0.7, 0.1, 3.05]}>
        <boxGeometry args={[2.3, 0.2, 0.7]} />
        <meshStandardMaterial map={marbleTex} roughness={0.4} />
      </mesh>

      {/* GROUND FLOOR — Main White Architectural Volume */}
      <mesh castShadow receiveShadow position={[-1.4, 1.75, -0.4]}>
        <boxGeometry args={[5.4, 2.65, 5.1]} />
        <meshStandardMaterial color="#F7F6F2" roughness={0.62} />
      </mesh>

      {/* Ground Floor Right Wing (Garage / Living Extension) */}
      <mesh castShadow receiveShadow position={[2.35, 1.65, -0.8]}>
        <boxGeometry args={[2.8, 2.45, 4.2]} />
        <meshStandardMaterial map={concreteTex} roughness={0.78} />
      </mesh>

      {/* Ground Floor Warm Interior Core (visible through glazing) */}
      <mesh position={[-0.8, 1.7, 1.9]}>
        <boxGeometry args={[3.9, 2.35, 0.3]} />
        <meshStandardMaterial
          color="#2B241D"
          emissive={interiorEmissive}
          emissiveIntensity={warmGlowIntensity * 0.55}
          roughness={0.8}
        />
      </mesh>

      {/* Ground Floor Natural Teak Wood Feature Cladding */}
      <mesh castShadow receiveShadow position={[-3.25, 1.75, 2.22]}>
        <boxGeometry args={[1.65, 2.6, 0.14]} />
        <meshStandardMaterial map={woodTex} roughness={0.58} />
      </mesh>
      {/* Vertical Teak Louvers by Entrance */}
      {[-0.2, 0.02, 0.24, 0.46].map((xOffset, idx) => (
        <mesh key={idx} castShadow position={[0.95 + xOffset, 1.7, 2.22]}>
          <boxGeometry args={[0.07, 2.55, 0.16]} />
          <meshStandardMaterial map={woodTex} roughness={0.55} />
        </mesh>
      ))}

      {/* Large Ground Floor Glass Windows & Entrance Doors */}
      <mesh position={[-1.1, 1.72, 2.22]}>
        <boxGeometry args={[2.45, 2.35, 0.06]} />
        <meshPhysicalMaterial
          color="#BBD5E8"
          transparent
          opacity={0.42}
          roughness={0.08}
          metalness={0.1}
          reflectivity={0.9}
        />
      </mesh>
      {/* Dark Charcoal Mullion Frame */}
      {[-2.32, -1.1, 0.12].map((x, idx) => (
        <mesh key={idx} position={[x, 1.72, 2.24]}>
          <boxGeometry args={[0.06, 2.4, 0.1]} />
          <meshStandardMaterial color="#1D1D1F" metalness={0.6} roughness={0.35} />
        </mesh>
      ))}

      {/* Ground Floor Entry Canopy Slab */}
      <mesh castShadow receiveShadow position={[-0.7, 2.98, 2.55]}>
        <boxGeometry args={[4.4, 0.18, 1.5]} />
        <meshStandardMaterial color="#1E1E20" roughness={0.45} metalness={0.3} />
      </mesh>

      {/* FIRST FLOOR — Cantilevered Luxury Frame */}
      {/* Structural Slab */}
      <mesh castShadow receiveShadow position={[-0.2, 3.22, -0.1]}>
        <boxGeometry args={[8.5, 0.28, 6.2]} />
        <meshStandardMaterial color="#F2F1ED" roughness={0.55} />
      </mesh>

      {/* Upper Left Volume (White Stucco + Projecting Frame) */}
      <mesh castShadow receiveShadow position={[-1.55, 4.55, -0.45]}>
        <boxGeometry args={[5.1, 2.4, 4.9]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.55} />
      </mesh>

      {/* Upper Right Suite Volume */}
      <mesh castShadow receiveShadow position={[2.25, 4.55, -0.8]}>
        <boxGeometry args={[2.9, 2.4, 4.1]} />
        <meshStandardMaterial color="#F5F4F0" roughness={0.58} />
      </mesh>

      {/* Upper Floor Warm Teak Wood Recessed Wall & Soffit */}
      <mesh castShadow receiveShadow position={[0.1, 4.55, 1.98]}>
        <boxGeometry args={[5.2, 2.35, 0.12]} />
        <meshStandardMaterial map={woodTex} roughness={0.58} />
      </mesh>
      <mesh position={[-0.2, 5.72, 2.25]}>
        <boxGeometry args={[7.8, 0.08, 1.35]} />
        <meshStandardMaterial map={woodTex} roughness={0.6} />
      </mesh>

      {/* Upper Floor Large Panoramic Glass Windows */}
      <mesh position={[-1.4, 4.55, 2.08]}>
        <boxGeometry args={[3.4, 2.15, 0.06]} />
        <meshPhysicalMaterial
          color="#C2D9EB"
          transparent
          opacity={0.44}
          roughness={0.08}
          metalness={0.12}
        />
      </mesh>
      <mesh position={[-1.4, 4.55, 1.92]}>
        <boxGeometry args={[3.2, 1.95, 0.1]} />
        <meshStandardMaterial
          color="#2D251E"
          emissive={interiorEmissive}
          emissiveIntensity={warmGlowIntensity * 0.6}
        />
      </mesh>

      {/* Cantilevered Glass Balcony + Stainless Handrail */}
      <mesh castShadow receiveShadow position={[-0.4, 3.32, 2.65]}>
        <boxGeometry args={[5.8, 0.14, 1.4]} />
        <meshStandardMaterial map={concreteTex} roughness={0.7} />
      </mesh>
      <mesh position={[-0.4, 3.88, 3.31]}>
        <boxGeometry args={[5.76, 0.96, 0.05]} />
        <meshPhysicalMaterial
          color="#B5D4EA"
          transparent
          opacity={0.36}
          roughness={0.05}
          metalness={0.15}
        />
      </mesh>
      {/* Top Metal Handrail */}
      <mesh position={[-0.4, 4.38, 3.31]}>
        <boxGeometry args={[5.82, 0.05, 0.07]} />
        <meshStandardMaterial color="#171717" metalness={0.7} roughness={0.28} />
      </mesh>
      {/* Brand Red Architectural Accent Fin */}
      <mesh castShadow position={[-3.95, 4.55, 2.1]}>
        <boxGeometry args={[0.14, 2.58, 1.25]} />
        <meshStandardMaterial color="#AC1A2D" roughness={0.45} />
      </mesh>

      {/* Roof Slab + Architectural Overhang & Pergola */}
      <mesh castShadow receiveShadow position={[0.1, 5.9, -0.15]}>
        <boxGeometry args={[8.7, 0.28, 6.4]} />
        <meshStandardMaterial color="#F7F6F2" roughness={0.55} />
      </mesh>
      {/* Roof Pergola Timber Beams over Right Terrace */}
      {[0, 0.5, 1.0, 1.5, 2.0].map((x, idx) => (
        <mesh key={idx} castShadow position={[1.5 + x, 6.08, 1.85]}>
          <boxGeometry args={[0.12, 0.16, 2.2]} />
          <meshStandardMaterial map={woodTex} roughness={0.6} />
        </mesh>
      ))}

      {/* Minimalist Compound Wall & Planter Box */}
      <mesh castShadow receiveShadow position={[-4.5, 0.45, 3.7]}>
        <boxGeometry args={[3.4, 0.9, 0.22]} />
        <meshStandardMaterial color="#EDEDEA" roughness={0.7} />
      </mesh>
      <mesh castShadow receiveShadow position={[-2.2, 0.3, 3.25]}>
        <boxGeometry args={[2.3, 0.45, 0.7]} />
        <meshStandardMaterial map={darkConcreteTex} roughness={0.85} />
      </mesh>

      {/* Architectural Tropical Trees / Shrubs */}
      {[
        [-4.6, 0.95, 2.2, 0.58],
        [-4.9, 1.25, -1.5, 0.72],
        [4.55, 1.1, 0.6, 0.62],
        [-2.2, 0.72, 3.25, 0.34],
      ].map(([x, y, z, r], idx) => (
        <group key={idx} position={[x, y, z]}>
          <mesh castShadow position={[0, -y * 0.45, 0]}>
            <cylinderGeometry args={[0.08, 0.11, y * 0.9, 8]} />
            <meshStandardMaterial color="#5E4634" roughness={0.9} />
          </mesh>
          <mesh castShadow>
            <dodecahedronGeometry args={[r, 1]} />
            <meshStandardMaterial color="#3B6237" roughness={0.88} />
          </mesh>
        </group>
      ))}

      {/* Warm Exterior Architectural Lights (Active especially in Night Mode) */}
      <pointLight
        position={[-0.7, 2.75, 2.65]}
        intensity={nightMode ? 3.2 : 0.4}
        distance={7}
        color="#FFC88A"
      />
      <pointLight
        position={[0.2, 5.45, 2.4]}
        intensity={nightMode ? 2.6 : 0.25}
        distance={7}
        color="#FFD19B"
      />
      <pointLight
        position={[-1.2, 1.8, 1.4]}
        intensity={nightMode ? 2.2 : 0.2}
        distance={6}
        color="#FFB870"
      />
    </group>
  );
}
