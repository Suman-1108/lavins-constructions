'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import {
  getArchitecturalLabelTexture,
  getConcreteTexture,
  getGrassGroundTexture,
  getMarbleTexture,
  getWoodTexture,
} from './ProceduralTextures';

interface ConstructionSequenceSceneProps {
  progress: number; // 0 to 1
  showLabels?: boolean;
}

function clamp01(val: number) {
  return Math.max(0, Math.min(1, val));
}

function rangeProgress(progress: number, start: number, end: number) {
  return clamp01((progress - start) / (end - start));
}

// Smooth camera waypoints keyed across the 7 stages (interpolated continuously)
const CAMERA_KEYFRAMES: Array<{
  p: number;
  pos: [number, number, number];
  look: [number, number, number];
}> = [
  { p: 0.0, pos: [11, 7.5, 11.5], look: [0, 0.2, 0] },      // Stage 1: Surveying perspective
  { p: 0.16, pos: [0.1, 15.5, 1.5], look: [0, 0, 0] },      // Stage 2: Top-down architectural blueprint view
  { p: 0.32, pos: [10.5, 6.2, 10.5], look: [-0.2, 1.0, 0] }, // Stage 3: Foundation & columns
  { p: 0.5, pos: [11.5, 7.2, 11.5], look: [-0.2, 2.8, 0] },  // Stage 4: Structural frame & slabs
  { p: 0.66, pos: [10.8, 5.4, 11.2], look: [-0.4, 2.6, 0.4] }, // Stage 5: Exterior finishing
  { p: 0.78, pos: [0.2, 2.2, 5.4], look: [-0.9, 1.6, 0.2] },   // Approaching entrance
  { p: 0.84, pos: [-0.4, 1.9, 1.9], look: [-1.4, 1.5, -1.6] }, // Stage 6: Inside Living & Kitchen
  { p: 0.94, pos: [10.6, 4.8, 11.6], look: [-0.3, 2.5, 0.2] }, // Stage 7: Final evening cinematic view
  { p: 1.0, pos: [11.2, 5.0, 12.0], look: [-0.3, 2.6, 0.2] },
];

function sampleCamera(progress: number) {
  const p = clamp01(progress);
  for (let i = 0; i < CAMERA_KEYFRAMES.length - 1; i++) {
    const a = CAMERA_KEYFRAMES[i];
    const b = CAMERA_KEYFRAMES[i + 1];
    if (p >= a.p && p <= b.p) {
      const local = (p - a.p) / Math.max(0.0001, b.p - a.p);
      // Smoothstep easing for cinematic transitions without jumps
      const t = local * local * (3 - 2 * local);
      return {
        pos: [
          THREE.MathUtils.lerp(a.pos[0], b.pos[0], t),
          THREE.MathUtils.lerp(a.pos[1], b.pos[1], t),
          THREE.MathUtils.lerp(a.pos[2], b.pos[2], t),
        ] as [number, number, number],
        look: [
          THREE.MathUtils.lerp(a.look[0], b.look[0], t),
          THREE.MathUtils.lerp(a.look[1], b.look[1], t),
          THREE.MathUtils.lerp(a.look[2], b.look[2], t),
        ] as [number, number, number],
      };
    }
  }
  const last = CAMERA_KEYFRAMES[CAMERA_KEYFRAMES.length - 1];
  return { pos: last.pos, look: last.look };
}

export function ConstructionSequenceScene({
  progress,
  showLabels = true,
}: ConstructionSequenceSceneProps) {
  const { camera } = useThree();
  const targetLook = useRef(new THREE.Vector3(0, 1, 0));
  const targetPos = useRef(new THREE.Vector3(11, 7.5, 11.5));

  const woodTex = useMemo(() => getWoodTexture('teak'), []);
  const walnutTex = useMemo(() => getWoodTexture('walnut'), []);
  const concreteTex = useMemo(() => getConcreteTexture('light'), []);
  const darkConcreteTex = useMemo(() => getConcreteTexture('dark'), []);
  const marbleTex = useMemo(() => getMarbleTexture(), []);
  const lawnTex = useMemo(() => getGrassGroundTexture(), []);
  const plotBoundaryLabelTex = useMemo(
    () => getArchitecturalLabelTexture('PLOT BOUNDARY: 60 FT × 45 FT', 'red'),
    []
  );
  const livingLabelTex = useMemo(() => getArchitecturalLabelTexture('LIVING HALL', 'dark'), []);
  const foyerLabelTex = useMemo(() => getArchitecturalLabelTexture('FOYER', 'dark'), []);
  const kitchenLabelTex = useMemo(() => getArchitecturalLabelTexture('MODULAR KITCHEN', 'dark'), []);
  const suiteLabelTex = useMemo(() => getArchitecturalLabelTexture('MASTER SUITE', 'dark'), []);

  // Layer activation values (0 -> 1)
  const surveyP = rangeProgress(progress, 0.0, 0.14);
  const planP = rangeProgress(progress, 0.12, 0.28);
  const foundationP = rangeProgress(progress, 0.27, 0.43);
  const structureP = rangeProgress(progress, 0.42, 0.59);
  const exteriorP = rangeProgress(progress, 0.58, 0.74);
  const interiorP = rangeProgress(progress, 0.72, 0.87);
  const handoverP = rangeProgress(progress, 0.87, 1.0);

  // Smooth continuous camera interpolation every frame
  useFrame(() => {
    const { pos, look } = sampleCamera(progress);
    targetPos.current.set(pos[0], pos[1], pos[2]);
    targetLook.current.set(look[0], look[1], look[2]);
    camera.position.lerp(targetPos.current, 0.08);
    camera.lookAt(targetLook.current);
  });

  // Column grid positions (3x3 architectural structural bay)
  const columnPositions: [number, number][] = useMemo(
    () => [
      [-4.0, -2.8],
      [-1.3, -2.8],
      [1.4, -2.8],
      [3.8, -2.8],
      [-4.0, 0.0],
      [-1.3, 0.0],
      [1.4, 0.0],
      [3.8, 0.0],
      [-4.0, 2.2],
      [-1.3, 2.2],
      [1.4, 2.2],
      [3.8, 2.2],
    ],
    []
  );

  // Floor plan line loops (Stage 02)
  const floorPlanRooms = useMemo(
    () => [
      // Outer footprint
      [
        [-4.2, 0.08, -3.0],
        [4.0, 0.08, -3.0],
        [4.0, 0.08, 2.4],
        [-4.2, 0.08, 2.4],
        [-4.2, 0.08, -3.0],
      ] as [number, number, number][],
      // Living + Foyer divider
      [
        [-1.3, 0.08, -3.0],
        [-1.3, 0.08, 2.4],
      ] as [number, number, number][],
      // Kitchen / Dining split
      [
        [1.4, 0.08, -3.0],
        [1.4, 0.08, 2.4],
      ] as [number, number, number][],
      [
        [-4.2, 0.08, 0.0],
        [4.0, 0.08, 0.0],
      ] as [number, number, number][],
    ],
    []
  );

  const eveningGlow = handoverP * 2.6 + interiorP * 0.5;
  const ambientIntensity = THREE.MathUtils.lerp(0.75, 0.35, handoverP);
  const sunIntensity = THREE.MathUtils.lerp(1.45, 0.65, handoverP);

  return (
    <>
      <ambientLight intensity={ambientIntensity} />
      <directionalLight
        position={[14, 18, 10]}
        intensity={sunIntensity}
        color={handoverP > 0.3 ? '#FFB978' : '#FFFDF8'}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      <group position={[0, -0.5, 0]}>
        {/* Base Soil Plot (transitions to landscaped lawn in Stage 5 & 7) */}
        <mesh receiveShadow position={[0, -0.1, 0]}>
          <boxGeometry args={[14, 0.2, 12]} />
          <meshStandardMaterial
            color={exteriorP > 0.4 ? '#5D774A' : '#A98A6E'}
            map={exteriorP > 0.4 ? lawnTex : undefined}
            roughness={0.95}
          />
        </mesh>

        {/* STAGE 01: LAND SURVEYING — Grid, Red Plot Boundary & Corner Beacons */}
        {progress < 0.36 && (
          <group>
            <gridHelper args={[13, 26, '#AC1A2D', '#C9B9AA']} position={[0, 0.02, 0]} />
            {/* Brand Red Plot Boundary Perimeter */}
            <Line
              points={[
                [-5.2, 0.06, -4.0],
                [5.2, 0.06, -4.0],
                [5.2, 0.06, 3.8],
                [-5.2, 0.06, 3.8],
                [-5.2, 0.06, -4.0],
              ]}
              color="#AC1A2D"
              lineWidth={3}
            />
            {/* Corner Survey Pegs */}
            {[
              [-5.2, -4.0],
              [5.2, -4.0],
              [5.2, 3.8],
              [-5.2, 3.8],
            ].map(([x, z], i) => (
              <group key={i} position={[x, 0.35 * Math.max(0.2, surveyP), z]}>
                <mesh>
                  <cylinderGeometry args={[0.07, 0.07, 0.7, 12]} />
                  <meshStandardMaterial color="#AC1A2D" />
                </mesh>
                <mesh position={[0, 0.42, 0]}>
                  <sphereGeometry args={[0.12, 12, 12]} />
                  <meshStandardMaterial color="#FFFFFF" emissive="#AC1A2D" emissiveIntensity={0.8} />
                </mesh>
              </group>
            ))}
            {showLabels && progress < 0.14 && (
              <sprite position={[0, 0.75, 4.1]} scale={[4.4, 0.82, 1]}>
                <spriteMaterial map={plotBoundaryLabelTex} transparent depthWrite={false} />
              </sprite>
            )}
          </group>
        )}

        {/* STAGE 02: ARCHITECTURAL PLANNING — Top-down Blueprint Lines & Room Labels */}
        {planP > 0.05 && progress < 0.48 && (
          <group>
            {floorPlanRooms.map((pts, idx) => (
              <Line
                key={idx}
                points={pts}
                color={idx === 0 ? '#AC1A2D' : '#171717'}
                lineWidth={idx === 0 ? 2.5 : 1.5}
              />
            ))}
            {showLabels && progress >= 0.13 && progress < 0.29 && (
              <>
                <mesh position={[-2.7, 0.12, 1.15]} rotation={[-Math.PI / 2, 0, 0]}>
                  <planeGeometry args={[2.1, 0.42]} />
                  <meshBasicMaterial map={livingLabelTex} transparent />
                </mesh>
                <mesh position={[0.05, 0.12, 1.15]} rotation={[-Math.PI / 2, 0, 0]}>
                  <planeGeometry args={[1.6, 0.42]} />
                  <meshBasicMaterial map={foyerLabelTex} transparent />
                </mesh>
                <mesh position={[2.7, 0.12, -1.45]} rotation={[-Math.PI / 2, 0, 0]}>
                  <planeGeometry args={[2.3, 0.42]} />
                  <meshBasicMaterial map={kitchenLabelTex} transparent />
                </mesh>
                <mesh position={[-2.7, 0.12, -1.45]} rotation={[-Math.PI / 2, 0, 0]}>
                  <planeGeometry args={[2.1, 0.42]} />
                  <meshBasicMaterial map={suiteLabelTex} transparent />
                </mesh>
              </>
            )}
          </group>
        )}

        {/* STAGE 03: FOUNDATION — Excavation Plinth, Isolated Footings & Vertical RCC Columns */}
        {foundationP > 0.02 && (
          <group>
            {/* Plinth Foundation Slab */}
            <mesh
              receiveShadow
              castShadow
              position={[-0.1, 0.15 * Math.min(1, foundationP * 1.4), -0.3]}
              scale={[1, Math.min(1, foundationP * 1.6), 1]}
            >
              <boxGeometry args={[8.5, 0.36, 6.0]} />
              <meshStandardMaterial map={darkConcreteTex} roughness={0.85} />
            </mesh>

            {/* Isolated Footings + Ground Structural Columns */}
            {columnPositions.map(([cx, cz], idx) => {
              const colGrow = clamp01((foundationP - 0.18) * 1.45);
              return (
                <group key={idx} position={[cx, 0, cz]}>
                  <mesh receiveShadow position={[0, 0.12, 0]}>
                    <boxGeometry args={[0.72, 0.24, 0.72]} />
                    <meshStandardMaterial color="#8E8E8E" roughness={0.9} />
                  </mesh>
                  {colGrow > 0.02 && (
                    <mesh
                      castShadow
                      position={[0, 0.3 + colGrow * 1.45, 0]}
                      scale={[1, colGrow, 1]}
                    >
                      <boxGeometry args={[0.28, 2.9, 0.28]} />
                      <meshStandardMaterial map={concreteTex} roughness={0.8} />
                    </mesh>
                  )}
                  {/* Steel Rebar Starters visible during Stage 3 & 4 */}
                  {structureP < 0.75 && colGrow > 0.3 && (
                    <mesh position={[0, 0.3 + colGrow * 3.05, 0]}>
                      <cylinderGeometry args={[0.04, 0.04, 0.45, 6]} />
                      <meshStandardMaterial color="#584C46" metalness={0.8} roughness={0.35} />
                    </mesh>
                  )}
                </group>
              );
            })}
          </group>
        )}

        {/* STAGE 04: STRUCTURAL CONSTRUCTION — Walls, 1st-Floor Slab, Upper Columns & Roof */}
        {structureP > 0.02 && (
          <group>
            {/* Ground Floor Masonry Walls */}
            {(() => {
              const gfWall = rangeProgress(structureP, 0.0, 0.45);
              const slabP = rangeProgress(structureP, 0.35, 0.65);
              const ufWall = rangeProgress(structureP, 0.55, 0.88);
              const roofP = rangeProgress(structureP, 0.8, 1.0);

              // When camera moves inside during Stage 6 (interiorP > 0.15), fade front glass/wall slightly if needed
              const wallColor = exteriorP > 0.25 ? '#F7F6F2' : '#B7ACA2';

              return (
                <>
                  {/* Ground Floor Back & Side Core Walls */}
                  {gfWall > 0.02 && (
                    <group scale={[1, gfWall, 1]}>
                      {/* Back Wall */}
                      <mesh castShadow receiveShadow position={[-0.1, 1.75, -2.9]}>
                        <boxGeometry args={[8.1, 2.7, 0.24]} />
                        <meshStandardMaterial color={wallColor} roughness={0.78} />
                      </mesh>
                      {/* Left Wall */}
                      <mesh castShadow receiveShadow position={[-4.05, 1.75, -0.3]}>
                        <boxGeometry args={[0.24, 2.7, 5.2]} />
                        <meshStandardMaterial color={wallColor} roughness={0.78} />
                      </mesh>
                      {/* Right Wall */}
                      <mesh castShadow receiveShadow position={[3.85, 1.75, -0.6]}>
                        <boxGeometry args={[0.24, 2.7, 4.6]} />
                        <meshStandardMaterial color={wallColor} roughness={0.78} />
                      </mesh>
                      {/* Interior Partition (Living / Kitchen) */}
                      <mesh castShadow receiveShadow position={[1.4, 1.75, -1.2]}>
                        <boxGeometry args={[0.18, 2.7, 3.4]} />
                        <meshStandardMaterial color={wallColor} roughness={0.78} />
                      </mesh>
                    </group>
                  )}

                  {/* First-Floor RCC Slab */}
                  {slabP > 0.02 && (
                    <mesh
                      castShadow
                      receiveShadow
                      position={[-0.1, 3.22, -0.25]}
                      scale={[slabP, 1, slabP]}
                    >
                      <boxGeometry args={[8.5, 0.28, 6.2]} />
                      <meshStandardMaterial
                        color={exteriorP > 0.3 ? '#F4F3EF' : '#AFAFAF'}
                        roughness={0.7}
                      />
                    </mesh>
                  )}

                  {/* Upper-Floor Structural Walls */}
                  {ufWall > 0.02 && (
                    <group scale={[1, ufWall, 1]}>
                      <mesh castShadow receiveShadow position={[-1.4, 4.55, -0.5]}>
                        <boxGeometry args={[5.2, 2.4, 4.8]} />
                        <meshStandardMaterial color={wallColor} roughness={0.72} />
                      </mesh>
                      <mesh castShadow receiveShadow position={[2.35, 4.55, -0.8]}>
                        <boxGeometry args={[2.8, 2.4, 4.1]} />
                        <meshStandardMaterial color={wallColor} roughness={0.72} />
                      </mesh>
                    </group>
                  )}

                  {/* Roof Slab */}
                  {roofP > 0.02 && (
                    <mesh
                      castShadow
                      receiveShadow
                      position={[0.05, 5.88, -0.2]}
                      scale={[roofP, 1, 1]}
                    >
                      <boxGeometry args={[8.7, 0.26, 6.3]} />
                      <meshStandardMaterial
                        color={exteriorP > 0.3 ? '#F7F6F2' : '#A6A6A6'}
                        roughness={0.65}
                      />
                    </mesh>
                  )}
                </>
              );
            })()}
          </group>
        )}

        {/* STAGE 05: EXTERIOR FINISHING — Wood Panels, Glass Windows, Balcony & Landscaping */}
        {exteriorP > 0.05 && (
          <group>
            {/* Natural Teak Cladding & Vertical Louvers */}
            <mesh castShadow position={[-3.3, 1.75, 2.28]} scale={[1, exteriorP, 1]}>
              <boxGeometry args={[1.6, 2.6, 0.14]} />
              <meshStandardMaterial map={woodTex} roughness={0.58} />
            </mesh>
            <mesh castShadow position={[0.1, 4.55, 1.98]} scale={[exteriorP, 1, 1]}>
              <boxGeometry args={[5.2, 2.35, 0.12]} />
              <meshStandardMaterial map={woodTex} roughness={0.58} />
            </mesh>

            {/* Brand Red Signature Architectural Fin */}
            <mesh castShadow position={[-4.0, 4.55, 2.08]} scale={[1, exteriorP, 1]}>
              <boxGeometry args={[0.14, 2.55, 1.2]} />
              <meshStandardMaterial color="#AC1A2D" roughness={0.45} />
            </mesh>

            {/* Ground Floor Entry Canopy */}
            <mesh castShadow position={[-0.7, 2.98, 2.55]} scale={[exteriorP, 1, 1]}>
              <boxGeometry args={[4.4, 0.16, 1.45]} />
              <meshStandardMaterial color="#1E1E20" roughness={0.45} />
            </mesh>

            {/* Toughened Glass Windows (Ground + Upper) */}
            <mesh position={[-1.1, 1.72, 2.22]}>
              <boxGeometry args={[2.5, 2.35, 0.05]} />
              <meshPhysicalMaterial
                color="#B8D4E8"
                transparent
                opacity={0.35 * exteriorP}
                roughness={0.08}
              />
            </mesh>
            <mesh position={[-1.4, 4.55, 2.08]}>
              <boxGeometry args={[3.4, 2.15, 0.05]} />
              <meshPhysicalMaterial
                color="#B8D4E8"
                transparent
                opacity={0.42 * exteriorP}
                roughness={0.08}
              />
            </mesh>

            {/* Cantilevered Glass Balcony & Metal Handrail */}
            <mesh castShadow position={[-0.4, 3.32, 2.65]} scale={[1, 1, exteriorP]}>
              <boxGeometry args={[5.8, 0.14, 1.4]} />
              <meshStandardMaterial map={concreteTex} roughness={0.7} />
            </mesh>
            <mesh position={[-0.4, 3.88, 3.31]} scale={[exteriorP, 1, 1]}>
              <boxGeometry args={[5.76, 0.96, 0.05]} />
              <meshPhysicalMaterial color="#B5D4EA" transparent opacity={0.36} roughness={0.05} />
            </mesh>
            <mesh position={[-0.4, 4.38, 3.31]} scale={[exteriorP, 1, 1]}>
              <boxGeometry args={[5.82, 0.05, 0.07]} />
              <meshStandardMaterial color="#171717" metalness={0.7} roughness={0.28} />
            </mesh>

            {/* Driveway Pavers & Architectural Trees */}
            <mesh receiveShadow position={[2.8, 0.02, 2.8]} scale={[exteriorP, 1, exteriorP]}>
              <boxGeometry args={[3.4, 0.04, 4.4]} />
              <meshStandardMaterial map={darkConcreteTex} roughness={0.85} />
            </mesh>
            {[
              [-4.8, 1.0, 2.2, 0.56],
              [4.6, 1.1, 0.4, 0.6],
            ].map(([x, y, z, r], i) => (
              <group key={i} position={[x, y, z]} scale={exteriorP}>
                <mesh position={[0, -y * 0.45, 0]}>
                  <cylinderGeometry args={[0.08, 0.1, y * 0.9, 8]} />
                  <meshStandardMaterial color="#5E4634" />
                </mesh>
                <mesh castShadow>
                  <dodecahedronGeometry args={[r, 1]} />
                  <meshStandardMaterial color="#3B6237" roughness={0.88} />
                </mesh>
              </group>
            ))}
          </group>
        )}

        {/* STAGE 06: INTERIOR DESIGN — Living Floor, Sofa, Kitchen Island & False Ceiling Lights */}
        {interiorP > 0.05 && (
          <group>
            {/* Polished Marble Living Room Floor */}
            <mesh receiveShadow position={[-1.4, 0.35, -0.3]}>
              <boxGeometry args={[5.1, 0.04, 5.0]} />
              <meshStandardMaterial map={marbleTex} roughness={0.22} />
            </mesh>

            {/* Living Room L-Shaped Sofa */}
            <group position={[-2.1, 0.6, -1.3]} scale={interiorP}>
              <mesh castShadow>
                <boxGeometry args={[2.2, 0.42, 0.9]} />
                <meshStandardMaterial color="#DFD3C3" roughness={0.85} />
              </mesh>
              <mesh castShadow position={[0, 0.35, -0.34]}>
                <boxGeometry args={[2.2, 0.45, 0.22]} />
                <meshStandardMaterial color="#D4C5B2" roughness={0.85} />
              </mesh>
              {/* Walnut Center Coffee Table */}
              <mesh castShadow position={[0, -0.04, 1.15]}>
                <boxGeometry args={[1.15, 0.26, 0.65]} />
                <meshStandardMaterial map={walnutTex} roughness={0.5} />
              </mesh>
            </group>

            {/* Modular Kitchen Island & Cabinetry */}
            <group position={[0.2, 0.78, -1.8]} scale={interiorP}>
              <mesh castShadow>
                <boxGeometry args={[1.6, 0.85, 0.75]} />
                <meshStandardMaterial color="#202022" roughness={0.55} />
              </mesh>
              <mesh position={[0, 0.45, 0]}>
                <boxGeometry args={[1.68, 0.06, 0.82]} />
                <meshStandardMaterial map={marbleTex} roughness={0.2} />
              </mesh>
            </group>

            {/* False Ceiling & Recessed Linear Cove Lighting */}
            <mesh position={[-1.4, 2.95, -0.4]}>
              <boxGeometry args={[4.4, 0.08, 4.2]} />
              <meshStandardMaterial
                color="#FFFFFF"
                emissive="#FFD7A3"
                emissiveIntensity={0.45 * interiorP + handoverP * 0.6}
              />
            </mesh>
            <pointLight
              position={[-1.4, 2.4, -0.8]}
              intensity={1.5 * interiorP + handoverP * 1.4}
              distance={7}
              color="#FFD29B"
            />
          </group>
        )}

        {/* STAGE 07: FINAL HANDOVER — Warm Evening Lighting & Compound Wall */}
        {handoverP > 0.05 && (
          <group>
            <mesh castShadow receiveShadow position={[-4.5, 0.45, 3.6]} scale={[handoverP, 1, 1]}>
              <boxGeometry args={[3.4, 0.9, 0.2]} />
              <meshStandardMaterial color="#EDEDEA" roughness={0.7} />
            </mesh>
            {/* Exterior Warm Soffit & Garden Lights */}
            <pointLight position={[-0.7, 2.8, 2.6]} intensity={eveningGlow} distance={8} color="#FFC684" />
            <pointLight position={[0.1, 5.5, 2.3]} intensity={eveningGlow * 0.85} distance={8} color="#FFD39E" />
          </group>
        )}
      </group>
    </>
  );
}
