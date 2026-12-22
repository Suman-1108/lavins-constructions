'use client';

import React, { useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { Maximize2, Minimize2, Moon, Sparkles, Sun } from 'lucide-react';
import { INTERIOR_CATEGORIES, MATERIAL_FINISHES } from '@/lib/constants';
import type { InteriorCategory, InteriorDesign, MaterialFinish } from '@/types';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { resolveMediaUrl } from '@/lib/api';
import { useInView, useIsMobile, useWebGLSupport } from '@/hooks/useViewport3D';

const InteriorCanvas = dynamic(
  () => import('./InteriorCanvas').then((m) => m.InteriorCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="h-full w-full flex items-center justify-center bg-[#F8F8F8] text-xs uppercase tracking-[0.2em] text-[#686868]">
        Loading 360° Interior Viewer...
      </div>
    ),
  }
);

export function InteriorExperienceWidget({
  interiors,
}: {
  interiors: InteriorDesign[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<InteriorCategory>('Living Room');
  const [wallFinish, setWallFinish] = useState<MaterialFinish>('Ivory');
  const [floorFinish, setFloorFinish] = useState<MaterialFinish>('White marble');
  const [furnitureFinish, setFurnitureFinish] = useState<MaterialFinish>('Natural wood');
  const [lightingMode, setLightingMode] = useState<'day' | 'warm' | 'night'>('day');
  const [viewMode, setViewMode] = useState<'3d' | 'before-after'>('3d');
  const [isFullscreen, setIsFullscreen] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const { ref: inViewRef, inView } = useInView(0.05);
  const isMobile = useIsMobile();
  const webglSupported = useWebGLSupport();

  const activeDesign =
    interiors.find((item) => item.category === selectedCategory) || interiors[0];

  const handleCategoryChange = (cat: InteriorCategory) => {
    setSelectedCategory(cat);
    const match = interiors.find((i) => i.category === cat);
    if (match?.defaultMaterials) {
      setWallFinish((match.defaultMaterials.wall as MaterialFinish) || 'Ivory');
      setFloorFinish((match.defaultMaterials.floor as MaterialFinish) || 'White marble');
      setFurnitureFinish((match.defaultMaterials.furniture as MaterialFinish) || 'Natural wood');
      setLightingMode(match.defaultMaterials.lightingMode || 'day');
    }
  };

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      try {
        await containerRef.current.requestFullscreen();
        setIsFullscreen(true);
      } catch {
        setIsFullscreen((prev) => !prev);
      }
    } else {
      await document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <div
      ref={(el) => {
        containerRef.current = el;
        inViewRef.current = el;
      }}
      className={`space-y-8 ${isFullscreen ? 'bg-white p-6 overflow-y-auto' : ''}`}
    >
      {/* Category Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        {INTERIOR_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => handleCategoryChange(cat)}
            className={`px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] border transition-colors ${
              selectedCategory === cat
                ? 'bg-[#AC1A2D] border-[#AC1A2D] text-white'
                : 'bg-white border-[#E5E5E5] text-[#171717] hover:border-[#171717]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Main 3D / Before-After Viewport + Material Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#F8F8F8] border border-[#E5E5E5] px-4 py-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setViewMode('3d')}
                className={`px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] border ${
                  viewMode === '3d'
                    ? 'bg-[#171717] border-[#171717] text-white'
                    : 'bg-white border-[#D9D9D9] text-[#171717]'
                }`}
              >
                360° 3D Viewer
              </button>
              <button
                type="button"
                onClick={() => setViewMode('before-after')}
                className={`px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] border ${
                  viewMode === 'before-after'
                    ? 'bg-[#171717] border-[#171717] text-white'
                    : 'bg-white border-[#D9D9D9] text-[#171717]'
                }`}
              >
                Before & After Slider
              </button>
            </div>

            <div className="flex items-center gap-2">
              {viewMode === '3d' && (
                <div className="flex items-center border border-[#D9D9D9] bg-white">
                  {[
                    { id: 'day', label: 'Day', icon: Sun },
                    { id: 'warm', label: 'Warm', icon: Sparkles },
                    { id: 'night', label: 'Night', icon: Moon },
                  ].map((mode) => {
                    const Icon = mode.icon;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setLightingMode(mode.id as 'day' | 'warm' | 'night')}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] ${
                          lightingMode === mode.id
                            ? 'bg-[#AC1A2D] text-white'
                            : 'text-[#171717] hover:bg-[#F8F8F8]'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">{mode.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label="Toggle Fullscreen"
                className="p-2 border border-[#D9D9D9] bg-white text-[#171717] hover:border-[#AC1A2D]"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-4 w-4" />
                ) : (
                  <Maximize2 className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {viewMode === '3d' ? (
            <div className="relative h-[400px] sm:h-[500px] border border-[#E5E5E5] bg-[#F8F8F8]">
              <div className="absolute top-3 left-3 z-10 bg-white/90 border border-[#E5E5E5] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#171717]">
                360° Interactive Concept — {selectedCategory} (Drag to Rotate, Scroll to Zoom)
              </div>
              {webglSupported ? (
                <InteriorCanvas
                  wallFinish={wallFinish}
                  floorFinish={floorFinish}
                  furnitureFinish={furnitureFinish}
                  lightingMode={lightingMode}
                  category={selectedCategory}
                  paused={!inView}
                  isMobile={isMobile}
                />
              ) : (
                <img
                  src={resolveMediaUrl(activeDesign?.afterImage || '/images/service-interiors.png')}
                  alt={selectedCategory}
                  className="h-full w-full object-cover"
                />
              )}
            </div>
          ) : (
            <BeforeAfterSlider
              beforeImage={resolveMediaUrl(activeDesign?.beforeImage || '/images/interior-shell-before.png')}
              afterImage={resolveMediaUrl(activeDesign?.afterImage || '/images/service-interiors.png')}
              beforeLabel="Bare Civil & Plastered Shell"
              afterLabel={`${selectedCategory} Concept Design`}
            />
          )}
        </div>

        {/* Right Material Customisation Panel */}
        <div className="lg:col-span-4 border border-[#E5E5E5] bg-white p-6 sm:p-7 space-y-6">
          <div className="pb-4 border-b border-[#E5E5E5]">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#AC1A2D]">
              Concept Material Studio
            </span>
            <h3 className="font-heading text-xl font-bold text-[#171717] mt-1">
              {activeDesign?.title || selectedCategory}
            </h3>
            <p className="text-xs text-[#686868] mt-1.5 leading-relaxed">
              {activeDesign?.description}
            </p>
          </div>

          {[
            { label: 'Wall Colour & Cladding', value: wallFinish, setter: setWallFinish },
            { label: 'Flooring Material', value: floorFinish, setter: setFloorFinish },
            { label: 'Furniture & Joinery Finish', value: furnitureFinish, setter: setFurnitureFinish },
          ].map((group) => (
            <div key={group.label} className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold uppercase tracking-[0.14em] text-[#171717]">
                  {group.label}
                </span>
                <span className="text-[#AC1A2D] font-medium">{group.value}</span>
              </div>
              <div className="grid grid-cols-7 gap-2">
                {MATERIAL_FINISHES.map((mat) => {
                  const selected = group.value === mat.name;
                  return (
                    <button
                      key={mat.name}
                      type="button"
                      title={mat.name}
                      aria-label={`${group.label}: ${mat.name}`}
                      onClick={() => group.setter(mat.name as MaterialFinish)}
                      className={`h-8 w-full border transition-transform ${
                        selected
                          ? 'border-[#AC1A2D] ring-2 ring-[#AC1A2D] scale-105'
                          : 'border-[#D9D9D9] hover:scale-105'
                      }`}
                      style={{ backgroundColor: mat.hex }}
                    />
                  );
                })}
              </div>
            </div>
          ))}

          <div className="pt-4 border-t border-[#E5E5E5] text-[11px] text-[#686868]">
            Finishes shown are real-time physically based concept simulations. Custom samples
            are presented during material selection.
          </div>
        </div>
      </div>
    </div>
  );
}
