'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Project } from '@/types';
import { resolveMediaUrl } from '@/lib/api';

export function PortfolioShowcaseSection({ projects }: { projects: Project[] }) {
  const [activeIdx, setActiveIdx] = useState(0);

  if (!projects.length) return null;

  const active = projects[activeIdx] || projects[0];
  const nextIdx = (activeIdx + 1) % projects.length;
  const nextProject = projects[nextIdx];
  const secondaryImage =
    active.galleryImages?.[1] || nextProject?.heroImage || active.heroImage;

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % projects.length);
  };

  return (
    <section className="bg-[#F8F8F8] text-[#171717] py-20 lg:py-28 border-b border-[#E5E5E5]">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Headline, Description & Project Switcher */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#AC1A2D]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#AC1A2D]">
                  Architectural Portfolio &amp; Concept Studies
                </span>
              </div>
              <h2 className="display-section text-[#171717]">
                Discover Our
                <br />
                Handpicked
                <br />
                <span className="font-light text-[#686868]">Projects</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#686868] leading-relaxed max-w-sm">
              Explore residential homes, contemporary villas, commercial facades, and
              interior concepts tailored for Tirunelveli, Thoothukudi, and Nagercoil.
            </p>

            {/* Interactive Controls & Counter */}
            <div className="pt-2 flex items-center gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="h-10 w-10 rounded-full border border-[#D9D9D9] bg-white flex items-center justify-center text-[#171717] hover:border-[#AC1A2D] hover:text-[#AC1A2D] transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project"
                  className="h-10 w-10 rounded-full border border-[#D9D9D9] bg-white flex items-center justify-center text-[#171717] hover:border-[#AC1A2D] hover:text-[#AC1A2D] transition-colors"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <span className="text-xs font-semibold text-[#686868] tabular-nums">
                0{activeIdx + 1} / 0{projects.length}
              </span>
            </div>

            <div className="pt-2">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#AC1A2D] hover:underline"
              >
                Explore Full Portfolio
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Center Column: Tall Vertical Hero Photograph */}
          <div className="lg:col-span-4">
            <Link
              href={`/projects/${active.slug}`}
              className="group block relative overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white shadow-sm aspect-[4/5]"
            >
              <img
                key={active.slug}
                src={resolveMediaUrl(active.heroImage)}
                alt={active.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#AC1A2D] shadow-sm">
                {active.status}
              </span>
            </Link>
          </div>

          {/* Right Column: Top White Info Card + Bottom Secondary Thumbnail & View Details */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6 h-full">
            {/* Top White Rounded Info Card */}
            <div className="bg-white rounded-2xl border border-[#E5E5E5] p-6 sm:p-7 shadow-sm space-y-3">
              <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-[#AC1A2D]">
                <span>{active.location}</span>
                <span className="text-[#686868]">{active.builtUpArea}</span>
              </div>
              <h3 className="font-heading text-xl font-bold text-[#171717]">
                {active.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#686868] leading-relaxed">
                {active.summary}
              </p>
              <div className="pt-2 text-[11px] font-medium text-[#686868]">
                {active.buildingType}
                {active.bhk !== 'N/A' ? ` • ${active.bhk}` : ''}
              </div>
            </div>

            {/* Bottom Split: Secondary Square Thumbnail + View Details Link */}
            <div className="flex items-end justify-between gap-5">
              <button
                type="button"
                onClick={handleNext}
                aria-label={`Preview ${nextProject?.title || 'next project'}`}
                className="group relative w-44 sm:w-48 aspect-square overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white shadow-sm shrink-0 text-left"
              >
                <img
                  src={resolveMediaUrl(secondaryImage)}
                  alt={nextProject?.title || active.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded-full bg-black/70 px-2.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
                  Next View
                </span>
              </button>

              <Link
                href={`/projects/${active.slug}`}
                className="inline-flex items-center gap-2 pb-2 text-xs sm:text-sm font-semibold text-[#171717] hover:text-[#AC1A2D] transition-colors whitespace-nowrap"
              >
                <span>View Details</span>
                <ArrowRight className="h-4 w-4 text-[#AC1A2D]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
