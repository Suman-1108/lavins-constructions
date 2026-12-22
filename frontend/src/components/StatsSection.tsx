'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { SiteSettings } from '@/types';
import { usePrefersReducedMotion } from '@/hooks/useViewport3D';

interface StatCounterProps {
  target: number;
  suffix?: string;
  padZero?: boolean;
  pillLabel: string;
}

function StatCounter({ target, suffix = '', padZero = false, pillLabel }: StatCounterProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [val, setVal] = useState(0);
  const [started, setStarted] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setVal(target);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion, started, target]);

  useEffect(() => {
    if (!started) return;
    const duration = 1200;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(eased * target));
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [started, target]);

  const formatted = padZero && val < 10 ? `0${val}` : String(val);

  return (
    <div
      ref={ref}
      className="relative flex items-center justify-center py-6 px-3"
    >
      <div className="font-heading text-6xl sm:text-7xl font-bold tracking-tight text-[#D9D9D9] tabular-nums select-none">
        {formatted}
        {suffix && <span className="text-[#AC1A2D]/70">{suffix}</span>}
      </div>
      <span className="-ml-4 rounded-xl bg-[#111113] px-3.5 py-2 text-[11px] font-semibold text-white shadow-md whitespace-nowrap">
        {pillLabel}
      </span>
    </div>
  );
}

export function StatsSection({ stats }: { stats: SiteSettings['stats'] }) {
  return (
    <section
      id="company-statistics"
      data-scroll-reveal
      className="bg-white py-10 sm:py-14 border-y border-[#E5E5E5]"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 items-center">
          <StatCounter
            target={stats.yearsExperience}
            suffix="+"
            pillLabel="Years Experience"
          />
          <StatCounter
            target={stats.housesCompleted}
            pillLabel="Houses Completed"
          />
          <StatCounter
            target={stats.projectsCompleted}
            pillLabel="Projects Completed"
          />
          <StatCounter
            target={stats.ongoingProjects}
            padZero
            pillLabel="Ongoing Projects"
          />
        </div>
      </div>
    </section>
  );
}
