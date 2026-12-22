'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Line, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import {
  getConcreteTexture,
  getGrassGroundTexture,
  getMarbleTexture,
  getWoodTexture,
} from './ProceduralTextures';

interface ArchitecturalBuild3DProps {
  targetProgress: number; // 0 to 1
  autoRotate?: boolean;
}

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function seg(p: number, start: number, end: number) {
  return clamp01((p - start) / Math.max(0.001, end - start));
}

export function ArchitecturalBuild3D({
  targetProgress,
  autoRotate = false,
}: ArchitecturalBuild3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const smoothRef = useRef(targetProgress);

  // Refs for smoothly animated layers
  const blueprintRef = useRef<THREE.Group>(null);
  const excavationRef = useRef<THREE.Group>(null);
  const foundationRef = useRef<THREE.Group>(null);
  const columnsRef = useRef<THREE.Group>(null);
  const structureRef = useRef<THREE.Group>(null);
  const encloseRef = useRef<THREE.Group>(null);
  const interiorRef = useRef<THREE.Group>(null);
  const soffitLightRef = useRef<THREE.PointLight>(null);
  const livingLightRef = useRef<THREE.PointLight>(null);

  const teakTex = useMemo(() => getWoodTexture('teak'), []);
  const walnutTex = useMemo(() => getWoodTexture('walnut'), []);
  const concreteLight = useMemo(() => getConcreteTexture('light'), []);
  const concreteDark = useMemo(() => getConcreteTexture('dark'), []);
  const marbleTex = useMemo(() => getMarbleTexture(), []);
  const lawnTex = useMemo(() => getGrassGroundTexture(), []);

  // Architectural wireframe blueprint outline lines
  const blueprintLines = useMemo(
    () => [
      // Plot setback perimeter (Brand Red)
      [
        [-5.6, 0.08, -4.2],
        [5.6, 0.08, -4.2],
        [5.6, 0.08, 4.2],
        [-5.6, 0.08, 4.2],
        [-5.6, 0.08, -4.2],
      ] as [number, number, number][],
      // Ground footprint wireframe
      [
        [-4.2, 0.1, -2.8],
        [4.1, 0.1, -2.8],
        [4.1, 0.1, 2.2],
        [-4.2, 0.1, 2.2],
        [-4.2, 0.1, -2.8],
      ] as [number, number, number][],
      // Upper cantilever wireframe box
      [
        [-4.3, 3.3, -2.9],
        [4.2, 3.3, -2.9],
        [4.2, 3.3, 2.7],
        [-4.3, 3.3, 2.7],
        [-4.3, 3.3, -2.9],
      ] as [number, number, number][],
      [
        [-4.3, 5.9, -2.9],
        [4.2, 5.9, -2.9],
        [4.2, 5.9, 2.7],
        [-4.3, 5.9, 2.7],
        [-4.3, 5.9, -2.9],
      ] as [number, number, number][],
      // Vertical wireframe risers
      [
        [-4.3, 0.1, 2.7],
        [-4.3, 5.9, 2.7],
      ] as [number, number, number][],
      [
        [4.2, 0.1, 2.7],
        [4.2, 5.9, 2.7],
      ] as [number, number, number][],
      [
        [-4.3, 0.1, -2.9],
        [-4.3, 5.9, -2.9],
      ] as [number, number, number][],
      [
        [4.2, 0.1, -2.9],
        [4.2, 5.9, -2.9],
      ] as [number, number, number][],
    ],
    []
  );

  const columnCoords: [number, number][] = useMemo(
    () => [
      [-4.0, -2.6],
      [-1.3, -2.6],
      [1.4, -2.6],
      [3.9, -2.6],
      [-4.0, 0.0],
      [-1.3, 0.0],
      [1.4, 0.0],
      [3.9, 0.0],
      [-4.0, 2.0],
      [-1.3, 2.0],
      [1.4, 2.0],
      [3.9, 2.0],
    ],
    []
  );

  useFrame((_, delta) => {
    smoothRef.current = THREE.MathUtils.lerp(smoothRef.current, targetProgress, 0.08);
    const p = smoothRef.current;

    if (groupRef.current && autoRotate) {
      groupRef.current.rotation.y += delta * 0.16;
    }

    const excavateP = seg(p, 0.14, 0.34);
    const foundP = seg(p, 0.3, 0.48);
    const colP = seg(p, 0.42, 0.58);
    const structP = seg(p, 0.54, 0.74);
    const encloseP = seg(p, 0.72, 0.88);
    const interiorP = seg(p, 0.86, 1.0);

    if (blueprintRef.current) {
      blueprintRef.current.visible = p < 0.52;
    }
    if (excavationRef.current) {
      excavationRef.current.visible = excavateP > 0.01;
      excavationRef.current.scale.set(1, Math.max(0.05, excavateP), 1);
    }
    if (foundationRef.current) {
      foundationRef.current.visible = foundP > 0.01;
      foundationRef.current.scale.set(1, Math.max(0.04, foundP), 1);
    }
    if (columnsRef.current) {
      columnsRef.current.visible = colP > 0.01;
      columnsRef.current.scale.set(1, Math.max(0.02, colP), 1);
    }
    if (structureRef.current) {
      structureRef.current.visible = structP > 0.01;
      structureRef.current.scale.set(1, Math.max(0.02, structP), 1);
    }
    if (encloseRef.current) {
      encloseRef.current.visible = encloseP > 0.01;
      encloseRef.current.scale.set(1, Math.max(0.02, encloseP), 1);
    }
    if (interiorRef.current) {
      interiorRef.current.visible = interiorP > 0.01;
      interiorRef.current.scale.setScalar(Math.max(0.05, interiorP));
    }
    if (soffitLightRef.current) {
      soffitLightRef.current.intensity = interiorP * 3.0;
    }
    if (livingLightRef.current) {
      livingLightRef.current.intensity = interiorP * 3.6 + encloseP * 0.6;
    }
  });

  return (
    <>
      <Environment preset="city" environmentIntensity={0.65} />
      <ambientLight intensity={0.45} />
      <directionalLight
        position={[14, 18, 12]}
        intensity={1.5}
        color="#FFF9F0"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-12, 8, -10]} intensity={0.45} color="#A6C1DF" />

      <OrbitControls
        enablePan={false}
        minDistance={9}
        maxDistance={21}
        minPolarAngle={0.35}
        maxPolarAngle={Math.PI / 2.08}
        target={[0, 1.8, 0]}
      />

      <group ref={groupRef} position={[0, -1.0, 0]} rotation={[0, -0.45, 0]}>
        {/* Architectural Display Maquette Base Plinth */}
        <mesh receiveShadow position={[0, -0.22, 0]}>
          <boxGeometry args={[12.8, 0.44, 9.8]} />
          <meshStandardMaterial color="#1A1D22" roughness={0.55} metalness={0.25} />
        </mesh>

        {/* Site Soil / Landscaped Ground Layer */}
        <mesh receiveShadow position={[0, 0.02, 0]}>
          <boxGeometry args={[12.2, 0.08, 9.2]} />
          <meshStandardMaterial
            map={targetProgress > 0.72 ? lawnTex : undefined}
            color={targetProgress > 0.72 ? '#597446' : '#746353'}
            roughness={0.94}
          />
        </mesh>

        {/* STAGE 01: SURVEY & ARCHITECTURAL WIREFRAME BLUEPRINT */}
        <group ref={blueprintRef}>
          <gridHelper args={[12, 24, '#AC1A2D', '#3B4048']} position={[0, 0.08, 0]} />
          {blueprintLines.map((pts, idx) => (
            <Line
              key={idx}
              points={pts}
              color={idx === 0 ? '#AC1A2D' : '#D9E4F0'}
              lineWidth={idx === 0 ? 2.5 : 1.3}
              transparent
              opacity={0.85}
            />
          ))}
        </group>

        {/* STAGE 02: EXCAVATION & RETAINING WALLS */}
        <group ref={excavationRef}>
          <mesh receiveShadow position={[-0.1, 0.14, -0.3]}>
            <boxGeometry args={[9.2, 0.2, 6.4]} />
            <meshStandardMaterial color="#584C42" roughness={0.95} />
          </mesh>
          {/* Retaining Perimeter Curb */}
          <mesh castShadow receiveShadow position={[0, 0.26, -3.55]}>
            <boxGeometry args={[9.6, 0.42, 0.26]} />
            <meshStandardMaterial map={concreteDark} roughness={0.85} />
          </mesh>
          <mesh castShadow receiveShadow position={[-4.68, 0.26, -0.3]}>
            <boxGeometry args={[0.26, 0.42, 6.7]} />
            <meshStandardMaterial map={concreteDark} roughness={0.85} />
          </mesh>
        </group>

        {/* STAGE 03: FOUNDATION SLABS, POOL BASIN & REBAR */}
        <group ref={foundationRef}>
          {/* Main Structural Plinth */}
          <mesh castShadow receiveShadow position={[0, 0.28, -0.25]}>
            <boxGeometry args={[8.6, 0.4, 5.7]} />
            <meshStandardMaterial map={concreteDark} roughness={0.82} />
          </mesh>
          {/* Terrace Deck Extension */}
          <mesh castShadow receiveShadow position={[-1.4, 0.24, 2.75]}>
            <boxGeometry args={[5.8, 0.32, 1.8]} />
            <meshStandardMaterial map={concreteLight} roughness={0.78} />
          </mesh>
          {/* Pool / Courtyard Water Basin */}
          <mesh receiveShadow position={[-1.9, 0.18, 3.05]}>
            <boxGeometry args={[4.4, 0.18, 1.3]} />
            <meshPhysicalMaterial
              color="#2A7B88"
              roughness={0.08}
              metalness={0.1}
              clearcoat={1}
              opacity={0.88}
              transparent
            />
          </mesh>
          {/* Isolated Footings + Exposed Steel Rebar */}
          {columnCoords.map(([cx, cz], i) => (
            <group key={i} position={[cx, 0.48, cz]}>
              <mesh position={[0, 0.15, 0]}>
                <boxGeometry args={[0.52, 0.18, 0.52]} />
                <meshStandardMaterial color="#8A8E93" roughness={0.85} />
              </mesh>
              <mesh position={[0, 0.45, 0]}>
                <cylinderGeometry args={[0.04, 0.04, 0.6, 6]} />
                <meshStandardMaterial color="#705B51" metalness={0.85} roughness={0.3} />
              </mesh>
            </group>
          ))}
        </group>

        {/* STAGE 04: STRUCTURAL RCC COLUMNS */}
        <group ref={columnsRef}>
          {columnCoords.map(([cx, cz], i) => (
            <mesh key={i} castShadow receiveShadow position={[cx, 1.9, cz]}>
              <boxGeometry args={[0.26, 2.9, 0.26]} />
              <meshStandardMaterial map={concreteLight} roughness={0.78} />
            </mesh>
          ))}
        </group>

        {/* STAGE 04B: FLOOR SLABS, MASONRY WALLS & UPPER CANTILEVER */}
        <group ref={structureRef}>
          {/* Ground Floor Core Walls */}
          <mesh castShadow receiveShadow position={[-0.1, 1.85, -2.65]}>
            <boxGeometry args={[8.1, 2.75, 0.24]} />
            <meshStandardMaterial color="#F2F1EC" roughness={0.65} />
          </mesh>
          <mesh castShadow receiveShadow position={[-4.0, 1.85, -0.35]}>
            <boxGeometry args={[0.24, 2.75, 4.8]} />
            <meshStandardMaterial color="#F2F1EC" roughness={0.65} />
          </mesh>
          <mesh castShadow receiveShadow position={[3.9, 1.85, -0.6]}>
            <boxGeometry args={[0.24, 2.75, 4.2]} />
            <meshStandardMaterial color="#F2F1EC" roughness={0.65} />
          </mesh>
          {/* Floating Staircase Core Treads */}
          {[0, 1, 2, 3, 4, 5, 6].map((step) => (
            <mesh
              key={step}
              castShadow
              position={[2.4, 0.75 + step * 0.34, -1.6 + step * 0.32]}
            >
              <boxGeometry args={[1.1, 0.08, 0.32]} />
              <meshStandardMaterial map={walnutTex} roughness={0.5} />
            </mesh>
          ))}

          {/* First Floor Cantilevered Slab */}
          <mesh castShadow receiveShadow position={[-0.05, 3.35, -0.05]}>
            <boxGeometry args={[8.7, 0.28, 5.9]} />
            <meshStandardMaterial color="#EAE9E4" roughness={0.6} />
          </mesh>

          {/* Upper Floor Structural Volumes */}
          <mesh castShadow receiveShadow position={[-1.5, 4.65, -0.4]}>
            <boxGeometry args={[5.2, 2.35, 4.7]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.58} />
          </mesh>
          <mesh castShadow receiveShadow position={[2.45, 4.65, -0.7]}>
            <boxGeometry args={[2.8, 2.35, 4.1]} />
            <meshStandardMaterial color="#F6F5F1" roughness={0.58} />
          </mesh>

          {/* Roof Overhang Slab */}
          <mesh castShadow receiveShadow position={[0.05, 5.95, -0.1]}>
            <boxGeometry args={[9.0, 0.28, 6.2]} />
            <meshStandardMaterial color="#F5F4F0" roughness={0.55} />
          </mesh>
        </group>

        {/* STAGE 05: ARCHITECTURAL ENCLOSE — TEAK CLADDING, GLASS & BALCONIES */}
        <group ref={encloseRef}>
          {/* Ground Floor Natural Teak Cladding */}
          <mesh castShadow position={[-3.15, 1.85, 2.08]}>
            <boxGeometry args={[1.7, 2.7, 0.14]} />
            <meshStandardMaterial map={teakTex} roughness={0.55} />
          </mesh>
          {/* Upper Floor Teak Recessed Wall & Soffit */}
          <mesh castShadow position={[0.1, 4.65, 1.98]}>
            <boxGeometry args={[5.3, 2.3, 0.12]} />
            <meshStandardMaterial map={teakTex} roughness={0.55} />
          </mesh>
          <mesh position={[-0.1, 5.78, 2.2]}>
            <boxGeometry args={[8.4, 0.08, 1.25]} />
            <meshStandardMaterial map={teakTex} roughness={0.58} />
          </mesh>

          {/* Brand Red Signature Architectural Vertical Fin */}
          <mesh castShadow position={[-4.12, 4.65, 2.1]}>
            <boxGeometry args={[0.14, 2.6, 1.25]} />
            <meshStandardMaterial color="#AC1A2D" roughness={0.4} metalness={0.15} />
          </mesh>

          {/* Anodized Charcoal Window Frames + Floor-to-Ceiling Glass */}
          <mesh position={[-0.7, 1.85, 2.08]}>
            <boxGeometry args={[3.1, 2.55, 0.05]} />
            <meshPhysicalMaterial
              color="#A5CBE3"
              transparent
              opacity={0.38}
              roughness={0.05}
              metalness={0.15}
              reflectivity={0.95}
            />
          </mesh>
          {[-2.25, -0.7, 0.85].map((x, idx) => (
            <mesh key={idx} position={[x, 1.85, 2.1]}>
              <boxGeometry args={[0.06, 2.6, 0.09]} />
              <meshStandardMaterial color="#181A1E" metalness={0.75} roughness={0.28} />
            </mesh>
          ))}

          {/* Upper Panoramic Glazing */}
          <mesh position={[-1.2, 4.65, 2.08]}>
            <boxGeometry args={[3.9, 2.15, 0.05]} />
            <meshPhysicalMaterial
              color="#B8D8ED"
              transparent
              opacity={0.4}
              roughness={0.05}
              metalness={0.15}
              reflectivity={0.95}
            />
          </mesh>

          {/* Cantilevered Glass Balcony + Brushed Metal Handrail */}
          <mesh castShadow receiveShadow position={[-0.3, 3.35, 2.68]}>
            <boxGeometry args={[6.1, 0.14, 1.35]} />
            <meshStandardMaterial map={concreteLight} roughness={0.65} />
          </mesh>
          <mesh position={[-0.3, 3.92, 3.32]}>
            <boxGeometry args={[6.05, 0.98, 0.04]} />
            <meshPhysicalMaterial color="#B5D4EA" transparent opacity={0.35} roughness={0.04} />
          </mesh>
          <mesh position={[-0.3, 4.42, 3.32]}>
            <boxGeometry args={[6.1, 0.05, 0.06]} />
            <meshStandardMaterial color="#181A1E" metalness={0.8} roughness={0.22} />
          </mesh>

          {/* Entry Canopy */}
          <mesh castShadow position={[-0.6, 3.1, 2.48]}>
            <boxGeometry args={[3.8, 0.14, 1.3]} />
            <meshStandardMaterial color="#181A1E" metalness={0.5} roughness={0.35} />
          </mesh>

          {/* Minimalist Architectural Trees & Driveway Pavers */}
          <mesh receiveShadow position={[2.8, 0.08, 3.0]}>
            <boxGeometry args={[3.1, 0.04, 3.0]} />
            <meshStandardMaterial map={concreteDark} roughness={0.82} />
          </mesh>
          {[
            [-4.9, 1.05, 2.4, 0.6],
            [4.8, 1.15, 0.3, 0.65],
          ].map(([x, y, z, r], i) => (
            <group key={i} position={[x, y, z]}>
              <mesh position={[0, -y * 0.45, 0]}>
                <cylinderGeometry args={[0.07, 0.1, y * 0.9, 8]} />
                <meshStandardMaterial color="#584333" roughness={0.9} />
              </mesh>
              <mesh castShadow>
                <dodecahedronGeometry args={[r, 1]} />
                <meshStandardMaterial color="#385B35" roughness={0.88} />
              </mesh>
            </group>
          ))}
        </group>

        {/* STAGE 06: BESPOKE INTERIORS, MARBLE DECK & WARM ARCHITECTURAL GLOW */}
        <group ref={interiorRef}>
          {/* Marble Living Room Floor */}
          <mesh receiveShadow position={[-0.8, 0.5, -0.3]}>
            <boxGeometry args={[5.5, 0.04, 4.4]} />
            <meshStandardMaterial map={marbleTex} roughness={0.18} />
          </mesh>
          {/* Interior Sofa + Walnut Table */}
          <mesh castShadow position={[-1.6, 0.72, -0.8]}>
            <boxGeometry args={[2.1, 0.4, 0.85]} />
            <meshStandardMaterial color="#E5DDD0" roughness={0.85} />
          </mesh>
          <mesh castShadow position={[-1.6, 0.64, 0.25]}>
            <boxGeometry args={[1.1, 0.24, 0.6]} />
            <meshStandardMaterial map={walnutTex} roughness={0.45} />
          </mesh>
          {/* Modular Kitchen Island */}
          <mesh castShadow position={[1.1, 0.92, -1.2]}>
            <boxGeometry args={[1.6, 0.82, 0.75]} />
            <meshStandardMaterial color="#1F2023" roughness={0.5} />
          </mesh>
          <mesh position={[1.1, 1.35, -1.2]}>
            <boxGeometry args={[1.68, 0.06, 0.82]} />
            <meshStandardMaterial map={marbleTex} roughness={0.15} />
          </mesh>
          {/* Warm Glow Interior Planes */}
          <mesh position={[-1.2, 4.6, 1.88]}>
            <boxGeometry args={[3.4, 1.8, 0.08]} />
            <meshStandardMaterial
              color="#FFE2BA"
              emissive="#FFB969"
              emissiveIntensity={1.6}
            />
          </mesh>
        </group>

        <pointLight
          ref={soffitLightRef}
          position={[-0.6, 2.9, 2.6]}
          intensity={0}
          distance={8}
          color="#FFC888"
        />
        <pointLight
          ref={livingLightRef}
          position={[-0.8, 2.1, 0.4]}
          intensity={0}
          distance={9}
          color="#FFC47D"
        />
      </group>
    </>
  );
}
