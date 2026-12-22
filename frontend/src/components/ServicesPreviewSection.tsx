'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Service } from '@/types';
import { resolveMediaUrl } from '@/lib/api';

export function ServicesPreviewSection({ services }: { services: Service[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeService = services[activeIdx] || services[0];

  if (!activeService) return null;

  return (
    <section className="bg-[#F8F8F8] py-20 lg:py-28 border-b border-[#E5E5E5]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#E5E5E5]">
          <div>
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-[1px] w-8 bg-[#AC1A2D]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#AC1A2D]">
                Complete Solutions Under One Roof
              </span>
            </div>
            <h2 className="display-section text-[#171717]">
              Architectural & Construction{' '}
              <span className="font-editorial italic font-medium text-[#AC1A2D]">Services</span>
            </h2>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] hover:text-[#AC1A2D] transition-colors"
          >
            View All Services
            <ArrowUpRight className="h-4 w-4 text-[#AC1A2D]" />
          </Link>
        </div>

        {/* Interactive Split: Left Numbered List, Right Large Visual Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-10 items-start">
          <div className="lg:col-span-6 divide-y divide-[#E5E5E5] border-y border-[#E5E5E5] bg-white">
            {services.map((svc, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <div
                  key={svc.slug}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`group transition-colors ${
                    isSelected ? 'bg-[#171717] text-white' : 'bg-white text-[#171717] hover:bg-[#F8F8F8]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 px-5 py-4 sm:py-5">
                    <button
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className="flex items-center gap-4 text-left flex-1 focus:outline-none"
                    >
                      <span
                        className={`text-xs font-semibold tracking-[0.16em] tabular-nums ${
                          isSelected ? 'text-[#AC1A2D]' : 'text-[#686868]'
                        }`}
                      >
                        {svc.number}
                      </span>
                      <span className="font-heading text-base sm:text-lg font-semibold">
                        {svc.title}
                      </span>
                    </button>
                    <Link
                      href={`/services/${svc.slug}`}
                      aria-label={`View details for ${svc.title}`}
                      className={`p-2 border transition-colors ${
                        isSelected
                          ? 'border-white/25 text-white hover:bg-[#AC1A2D] hover:border-[#AC1A2D]'
                          : 'border-[#E5E5E5] text-[#171717] hover:border-[#AC1A2D] hover:text-[#AC1A2D]'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="border border-[#E5E5E5] bg-white overflow-hidden">
              <div className="relative h-[320px] sm:h-[420px] w-full overflow-hidden bg-[#EAEAEA]">
                <img
                  key={activeService.slug}
                  src={resolveMediaUrl(activeService.heroImage)}
                  alt={activeService.title}
                  className="h-full w-full object-cover transition-all duration-500"
                />
                <div className="absolute top-4 left-4 bg-[#171717]/90 text-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em]">
                  Service {activeService.number}
                </div>
              </div>
              <div className="p-6 sm:p-8 space-y-4">
                <h3 className="font-heading text-2xl font-bold text-[#171717]">
                  {activeService.title}
                </h3>
                <p className="text-sm sm:text-base text-[#686868] leading-relaxed">
                  {activeService.shortDescription}
                </p>
                <div className="pt-2 flex items-center gap-4">
                  <Link
                    href={`/services/${activeService.slug}`}
                    className="inline-flex items-center gap-2 bg-[#AC1A2D] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white hover:bg-[#750F20] transition-colors"
                  >
                    Explore Service
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/get-a-quote?service=${encodeURIComponent(activeService.title)}`}
                    className="inline-flex items-center gap-2 border border-[#171717] px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#171717] hover:bg-[#171717] hover:text-white transition-colors"
                  >
                    Enquire
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
