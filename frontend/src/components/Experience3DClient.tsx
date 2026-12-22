'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Layers, Moon, RotateCw, Sun } from 'lucide-react';
import type { InteriorDesign, Model3D } from '@/types';
import { CONSTRUCTION_STAGES } from '@/lib/constants';
import { ProjectModelCanvas } from './ProjectModelCanvas';
import { ConstructionSequenceCanvas } from './ConstructionSequenceCanvas';
import { InteriorExperienceWidget } from './InteriorExperienceWidget';
import { useInView, useIsMobile } from '@/hooks/useViewport3D';

export function Experience3DClient({
  models,
  interiors,
}: {
  models: Model3D[];
  interiors: InteriorDesign[];
}) {
  const [activeTab, setActiveTab] = useState<'villa' | 'sequence' | 'interior'>('villa');
  const [nightMode, setNightMode] = useState(false);
  const [stageIdx, setStageIdx] = useState(4);
  const [selectedModelUrl, setSelectedModelUrl] = useState(
    models.find((m) => m.isDefaultHero)?.modelUrl || 'procedural:hero-villa'
  );

  const { ref, inView } = useInView(0.05);
  const isMobile = useIsMobile();

  const sequenceProgress = (stageIdx + 0.55) / CONSTRUCTION_STAGES.length;

  return (
    <section ref={ref} className="py-14 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-10">
        {/* Experience Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E5E5] pb-6">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'villa', label: '01. Luxury Villa Explorer' },
              { id: 'sequence', label: '02. 7-Stage Construction Sequence' },
              { id: 'interior', label: '03. 360° Interior Material Studio' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as 'villa' | 'sequence' | 'interior')}
                className={`px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] border transition-colors ${
                  activeTab === tab.id
                    ? 'bg-[#AC1A2D] border-[#AC1A2D] text-white'
                    : 'bg-white border-[#D9D9D9] text-[#171717] hover:border-[#171717]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <Link
            href="/get-a-quote"
            className="inline-flex items-center gap-2 bg-[#171717] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#AC1A2D] transition-colors"
          >
            Request Custom 3D Design
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {activeTab === 'villa' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-9 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#F8F8F8] border border-[#E5E5E5] px-4 py-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#171717]">
                  <RotateCw className="h-4 w-4 text-[#AC1A2D]" />
                  <span>Interactive Orbit Enabled — Drag to Rotate</span>
                </div>
                <button
                  type="button"
                  onClick={() => setNightMode((v) => !v)}
                  className="inline-flex items-center gap-2 border border-[#D9D9D9] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em]"
                >
                  {nightMode ? <Sun className="h-4 w-4 text-[#AC1A2D]" /> : <Moon className="h-4 w-4" />}
                  {nightMode ? 'Switch to Daylight' : 'Switch to Evening'}
                </button>
              </div>
              <div className="h-[460px] sm:h-[580px] border border-[#E5E5E5]">
                <ProjectModelCanvas
                  modelUrl={selectedModelUrl}
                  nightMode={nightMode}
                  paused={!inView}
                  isMobile={isMobile}
                />
              </div>
            </div>

            <div className="lg:col-span-3 border border-[#E5E5E5] bg-[#F8F8F8] p-6 space-y-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#AC1A2D]">
                <Layers className="h-4 w-4" />
                <span>Available 3D Models</span>
              </div>
              <div className="space-y-2.5">
                {models.map((m) => (
                  <button
                    key={m.slug}
                    type="button"
                    onClick={() => setSelectedModelUrl(m.modelUrl)}
                    className={`w-full text-left p-4 border transition-colors ${
                      selectedModelUrl === m.modelUrl
                        ? 'bg-[#171717] text-white border-[#171717]'
                        : 'bg-white text-[#171717] border-[#E5E5E5] hover:border-[#AC1A2D]'
                    }`}
                  >
                    <span className="block text-[10px] uppercase tracking-[0.14em] text-[#AC1A2D]">
                      {m.category}
                    </span>
                    <span className="block text-sm font-bold mt-1">{m.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'sequence' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3">
              {CONSTRUCTION_STAGES.map((st, idx) => (
                <button
                  key={st.key}
                  type="button"
                  onClick={() => setStageIdx(idx)}
                  className={`w-full text-left p-4 border transition-colors ${
                    stageIdx === idx
                      ? 'bg-[#171717] text-white border-[#171717]'
                      : 'bg-[#F8F8F8] text-[#171717] border-[#E5E5E5] hover:border-[#AC1A2D]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-[#AC1A2D]">{st.number}</span>
                    <span className="text-xs font-semibold uppercase tracking-[0.14em]">
                      {st.label}
                    </span>
                  </div>
                  <p
                    className={`text-xs mt-1.5 ${
                      stageIdx === idx ? 'text-[#CCCCCC]' : 'text-[#686868]'
                    }`}
                  >
                    {st.headline}
                  </p>
                </button>
              ))}
            </div>
            <div className="lg:col-span-8 h-[460px] sm:h-[580px] border border-[#E5E5E5]">
              <ConstructionSequenceCanvas
                progress={sequenceProgress}
                paused={!inView}
                isMobile={isMobile}
              />
            </div>
          </div>
        )}

        {activeTab === 'interior' && <InteriorExperienceWidget interiors={interiors} />}
      </div>
    </section>
  );
}
