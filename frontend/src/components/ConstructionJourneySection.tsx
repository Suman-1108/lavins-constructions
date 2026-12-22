'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, SkipForward } from 'lucide-react';
import { CONSTRUCTION_STAGES } from '@/lib/constants';
import { useInView, useIsMobile, usePrefersReducedMotion, useWebGLSupport } from '@/hooks/useViewport3D';

gsap.registerPlugin(ScrollTrigger);

const ConstructionSequenceCanvas = dynamic(
  () => import('./ConstructionSequenceCanvas').then((m) => m.ConstructionSequenceCanvas),
  { ssr: false }
);

export function ConstructionJourneySection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [manualStage, setManualStage] = useState<number | null>(null);

  const { ref: inViewRef, inView } = useInView(0.02);
  const isMobile = useIsMobile();
  const reducedMotion = usePrefersReducedMotion();
  const webglSupported = useWebGLSupport();

  // Desktop GSAP ScrollTrigger pinned scrub without uncontrolled hijacking
  useEffect(() => {
    if (reducedMotion || isMobile || !triggerRef.current) return;

    const ctx = gsap.context(() => {
      const state = { value: 0 };
      gsap.to(state, {
        value: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: triggerRef.current,
          start: 'top top',
          end: '+=3600',
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
          onUpdate: (self) => {
            setManualStage(null);
            const p = self.progress;
            setProgress(p);
            const idx = Math.min(
              CONSTRUCTION_STAGES.length - 1,
              Math.floor(p * CONSTRUCTION_STAGES.length)
            );
            setActiveStageIdx(idx);
          },
        },
      });
    }, triggerRef);

    return () => ctx.revert();
  }, [isMobile, reducedMotion]);

  const handleSelectStage = (idx: number) => {
    setManualStage(idx);
    setActiveStageIdx(idx);
    const targetProgress = (idx + 0.5) / CONSTRUCTION_STAGES.length;
    setProgress(targetProgress);
  };

  const handleSkip = () => {
    const nextEl = document.getElementById('company-statistics');
    if (nextEl) {
      nextEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const effectiveProgress =
    manualStage !== null ? (manualStage + 0.55) / CONSTRUCTION_STAGES.length : progress;
  const currentStage = CONSTRUCTION_STAGES[activeStageIdx];

  return (
    <section
      id="construction-journey"
      ref={(el) => {
        sectionRef.current = el as HTMLDivElement | null;
        inViewRef.current = el as HTMLDivElement | null;
      }}
      className="relative bg-[#F8F8F8] border-y border-[#E5E5E5]"
    >
      <div
        ref={triggerRef}
        className="mx-auto max-w-[1440px] min-h-screen flex flex-col justify-between px-5 sm:px-8 lg:px-12 py-12 lg:py-16"
      >
        {/* Top Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E5E5E5]">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#AC1A2D]">
              Signature 3D Experience • Scroll to Construct
            </span>
            <h2 className="display-section text-[#171717] mt-1">
              From Empty Plot to{' '}
              <span className="font-editorial italic font-medium text-[#AC1A2D]">
                Completed Luxury Villa
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="inline-flex items-center gap-2 self-start sm:self-auto border border-[#D9D9D9] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#171717] hover:border-[#AC1A2D] hover:text-[#AC1A2D] transition-colors"
          >
            <SkipForward className="h-3.5 w-3.5" />
            Skip Sequence
          </button>
        </div>

        {/* Main Stage Content + 3D Viewport */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-6 flex-1">
          {/* Left Narrative & Stage Stepper */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <span className="text-3xl sm:text-4xl font-bold text-[#AC1A2D] tabular-nums">
                {currentStage.number}
              </span>
              <span className="h-[1px] w-10 bg-[#D9D9D9]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#686868]">
                {currentStage.label}
              </span>
            </div>

            <h3 className="display-sub text-[#171717]">{currentStage.headline}</h3>
            <p className="text-sm sm:text-base leading-relaxed text-[#686868]">
              {currentStage.description}
            </p>

            {/* Stage Selector Pills (for touch, mobile, or quick inspection) */}
            <div className="grid grid-cols-7 gap-1.5 pt-2">
              {CONSTRUCTION_STAGES.map((stage, idx) => {
                const isActive = idx === activeStageIdx;
                const isPassed = idx < activeStageIdx;
                return (
                  <button
                    key={stage.key}
                    type="button"
                    onClick={() => handleSelectStage(idx)}
                    aria-label={`Stage ${stage.number}: ${stage.label}`}
                    className={`py-2.5 text-center text-xs font-semibold border transition-colors ${
                      isActive
                        ? 'bg-[#AC1A2D] border-[#AC1A2D] text-white'
                        : isPassed
                          ? 'bg-white border-[#AC1A2D]/40 text-[#AC1A2D]'
                          : 'bg-white border-[#E5E5E5] text-[#686868] hover:border-[#171717]'
                    }`}
                  >
                    {stage.number}
                  </button>
                );
              })}
            </div>

            {/* Progress Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px] uppercase tracking-[0.16em] text-[#686868]">
                <span>Construction Progress</span>
                <span className="font-semibold text-[#171717] tabular-nums">
                  {Math.round(effectiveProgress * 100)}%
                </span>
              </div>
              <div className="h-[3px] w-full bg-[#E5E5E5]">
                <div
                  className="h-full bg-[#AC1A2D] transition-all duration-150"
                  style={{ width: `${Math.round(effectiveProgress * 100)}%` }}
                />
              </div>
            </div>

            {activeStageIdx === CONSTRUCTION_STAGES.length - 1 && (
              <div className="pt-2">
                <Link
                  href="/get-a-quote"
                  className="inline-flex items-center gap-2.5 bg-[#AC1A2D] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#750F20] transition-colors"
                >
                  Start Your Project
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>

          {/* Right 3D Construction Canvas */}
          <div className="lg:col-span-7 relative h-[360px] sm:h-[440px] lg:h-[520px] w-full bg-white border border-[#E5E5E5]">
            <div className="absolute top-3 left-3 z-10 bg-white/90 border border-[#E5E5E5] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#171717]">
              Stage {currentStage.number} / 07 — {currentStage.label}
            </div>

            {webglSupported && !reducedMotion ? (
              <ConstructionSequenceCanvas
                progress={effectiveProgress}
                paused={!inView}
                isMobile={isMobile}
              />
            ) : (
              <img
                src={
                  activeStageIdx === 0
                    ? '/images/concept-plot-before.png'
                    : activeStageIdx <= 3
                      ? '/images/service-turnkey.png'
                      : activeStageIdx === 5
                        ? '/images/service-interiors.png'
                        : '/images/project-villa-concept.png'
                }
                alt={currentStage.label}
                className="h-full w-full object-cover"
              />
            )}
          </div>
        </div>

        {/* Bottom Architectural Stage Legend */}
        <div className="hidden md:grid grid-cols-7 gap-4 pt-4 border-t border-[#E5E5E5]">
          {CONSTRUCTION_STAGES.map((stage, idx) => (
            <button
              key={stage.key}
              type="button"
              onClick={() => handleSelectStage(idx)}
              className="text-left group"
            >
              <span
                className={`block text-[10px] font-semibold tracking-[0.16em] ${
                  idx === activeStageIdx ? 'text-[#AC1A2D]' : 'text-[#686868]'
                }`}
              >
                {stage.number}
              </span>
              <span
                className={`block text-[11px] font-medium mt-0.5 truncate transition-colors ${
                  idx === activeStageIdx
                    ? 'text-[#171717]'
                    : 'text-[#686868] group-hover:text-[#171717]'
                }`}
              >
                {stage.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
