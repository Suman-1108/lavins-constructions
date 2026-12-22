'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { SiteSettings } from '@/types';
import { usePrefersReducedMotion } from '@/hooks/useViewport3D';

function AnimatedMetric({
  target,
  suffix = '',
  padZero = false,
  label,
}: {
  target: number;
  suffix?: string;
  padZero?: boolean;
  label: string;
}) {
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
        if (entry.isIntersecting && !started) setStarted(true);
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion, started, target]);

  useEffect(() => {
    if (!started) return;
    const duration = 1100;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(eased * target));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [started, target]);

  const formatted = padZero && val < 10 ? `0${val}` : String(val);

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#171717] tabular-nums">
        {formatted}
        {suffix && <span className="text-[#AC1A2D]">{suffix}</span>}
      </div>
      <div className="text-xs sm:text-sm text-[#686868] font-medium">{label}</div>
    </div>
  );
}

const GALLERY_STRIP = [
  {
    src: '/lanvins-frames-webp/frame-128.webp',
    alt: 'Contemporary Luxury Villa Exterior',
    href: '/projects/contemporary-courtyard-villa-concept',
  },
  {
    src: '/images/service-interiors.png',
    alt: 'Minimalist Living Interior Concept',
    href: '/interiors',
  },
  {
    src: '/lanvins-frames-webp/frame-065.webp',
    alt: 'Precision RCC Structural Execution',
    href: '/services/residential-building-construction',
  },
  {
    src: '/lanvins-frames-webp/frame-196.webp',
    alt: 'Modular Island Kitchen & Dining',
    href: '/interiors',
  },
];

export function PromiseMetricsSection({ stats }: { stats: SiteSettings['stats'] }) {
  return (
    <section
      id="our-promise"
      className="bg-white text-[#171717] py-14 sm:py-20 border-b border-[#E5E5E5]"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Top Asymmetric About Row matching reference ("ABOUT US" left, "Your Trusted Partner in Construction." right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-2.5 pt-2">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#171717]">
              About Us
            </span>
            <span className="block h-[3px] w-10 bg-[#AC1A2D] rounded-full" />
          </div>

          <div className="lg:col-span-8 space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-[-0.025em] text-[#171717]">
              Your Trusted Partner
              <br />
              <span className="inline-block bg-[#AC1A2D] text-white px-2.5 py-0.5 mt-1 rounded-sm">
                in Construction.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#686868] max-w-xl leading-relaxed">
              Established in {stats.establishedYear} by an Infosys Chennai alumnus—delivering
              surveying, architectural planning, construction, and interior execution under one roof.
            </p>
          </div>
        </div>

        {/* Clean 4-Metric Row matching reference */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-2">
          <AnimatedMetric
            target={stats.yearsExperience}
            suffix="+"
            label="Years of Experience"
          />
          <AnimatedMetric
            target={stats.housesCompleted}
            label="Houses Completed"
          />
          <AnimatedMetric
            target={stats.projectsCompleted}
            label="Projects Completed"
          />
          <AnimatedMetric
            target={stats.ongoingProjects}
            padZero
            label="Ongoing Projects"
          />
        </div>

        {/* 4-Card Rounded Architectural Photo Strip matching reference */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {GALLERY_STRIP.map((card) => (
            <Link
              key={card.alt}
              href={card.href}
              className="group relative overflow-hidden rounded-2xl aspect-[4/3] sm:aspect-square bg-[#F4F4F4] border border-[#E5E5E5]"
            >
              <img
                src={card.src}
                alt={card.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
