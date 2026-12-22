import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function AboutPreviewSection() {
  return (
    <section
      data-scroll-reveal
      className="bg-white py-16 sm:py-24 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Centered Mixed-Weight Editorial Headline */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl leading-[1.12] tracking-tight text-[#171717]">
            <span className="font-normal">Helping you </span>
            <span className="font-bold">build spaces</span>
            <br />
            <span className="font-light text-[#8E8E8E]">that elevate your life</span>
          </h2>
        </div>

        {/* Asymmetric Collage Composition Matching Reference */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Square Experience Badge + Tailored Planning Copy */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-10 lg:gap-16">
            <div className="inline-flex flex-col items-center justify-center self-start lg:self-end border border-[#E5E5E5] rounded-2xl bg-white px-7 py-6 shadow-sm">
              <span className="font-heading text-4xl font-bold text-[#AC1A2D] tabular-nums">
                11+
              </span>
              <span className="mt-1 text-xs font-medium text-[#686868] text-center leading-tight">
                Years
                <br />
                of Experience
              </span>
            </div>

            <div className="space-y-2 max-w-xs lg:ml-auto lg:text-right">
              <h3 className="font-heading text-lg font-bold text-[#171717]">
                Complete Solutions Under One Roof
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-[#686868]">
                Founded in 2015 by an Infosys Chennai alumnus, uniting land surveying,
                architectural planning, construction, and bespoke interiors.
              </p>
            </div>
          </div>

          {/* Center Column: Rounded Architectural Visual + Overlapping Brand-Red Card */}
          <div className="lg:col-span-4 relative flex justify-center">
            <div className="relative w-full max-w-[380px]">
              <div className="overflow-hidden rounded-[26px] border border-[#E5E5E5] bg-[#F8F8F8] shadow-lg">
                <img
                  src="/images/project-villa-concept.png"
                  alt="LAVINS Contemporary Architectural Concept"
                  className="h-[360px] sm:h-[410px] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Overlapping Brand-Red Floating Callout Card */}
              <Link
                href="/about"
                className="group absolute -bottom-6 -right-2 sm:-right-8 w-56 sm:w-60 rounded-2xl bg-[#AC1A2D] p-5 text-white shadow-2xl hover:bg-[#750F20] transition-colors"
              >
                <p className="text-xs text-white/80 font-medium">Building Trust Since 2015.</p>
                <p className="mt-1 font-heading text-base font-bold leading-snug">
                  102 Houses Delivered With Precision.
                </p>
                <div className="mt-4 flex justify-end">
                  <span className="h-8 w-8 rounded-full bg-white text-[#171717] flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </div>
          </div>

          {/* Right Column: Precision at Every Step */}
          <div className="lg:col-span-4 pt-8 lg:pt-0 lg:pl-4 space-y-6">
            <div className="space-y-2 max-w-xs">
              <h3 className="font-heading text-lg font-bold text-[#171717]">
                Expert Guidance at Every Step
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-[#686868]">
                From soil assessment and architectural blueprints to structural execution and
                interior finishing, we keep every milestone transparent.
              </p>
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-[#171717] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#171717] hover:bg-[#171717] hover:text-white transition-colors"
              >
                Our Story
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
