'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import type { Service } from '@/types';
import { resolveMediaUrl } from '@/lib/api';

export function ServicesAccordionSection({ services }: { services: Service[] }) {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section
      id="services-overview"
      className="bg-[#141414] text-white py-20 lg:py-28 border-b border-white/10"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/15">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#AC1A2D]">
              What We Build
            </span>
            <h2 className="display-section text-white mt-2">
              Eight Disciplines.{' '}
              <span className="font-light text-white/65">One Roof.</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-white/65 max-w-sm leading-relaxed">
            Select any discipline to inspect scope of work, execution workflow, and full
            engineering specifications.
          </p>
        </div>

        <div className="divide-y divide-white/10">
          {services.map((svc, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={svc.slug} className="py-6 sm:py-7">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left group focus:outline-none"
                >
                  <div className="flex items-baseline gap-5 sm:gap-8">
                    <span className="text-xs font-bold tracking-[0.18em] text-[#AC1A2D] tabular-nums">
                      {svc.number}
                    </span>
                    <span className="font-heading text-xl sm:text-3xl font-bold text-white group-hover:text-white/80 transition-colors">
                      {svc.title}
                    </span>
                  </div>
                  <span className="h-9 w-9 border border-white/20 flex items-center justify-center text-white/75 group-hover:border-[#AC1A2D] group-hover:text-white shrink-0">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="mt-6 pl-0 sm:pl-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-5 space-y-4">
                      <p className="text-sm text-white/75 leading-relaxed">
                        {svc.shortDescription}
                      </p>
                      <div className="flex flex-wrap gap-3 pt-1">
                        <Link
                          href={`/services/${svc.slug}`}
                          className="inline-flex items-center gap-2 bg-[#AC1A2D] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#750F20] transition-colors"
                        >
                          Explore Service
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                        <Link
                          href={`/get-a-quote?service=${encodeURIComponent(svc.title)}`}
                          className="inline-flex items-center gap-2 border border-white/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:border-white transition-colors"
                        >
                          Request Quote
                        </Link>
                      </div>
                    </div>

                    <div className="lg:col-span-4 space-y-2 text-xs text-white/70">
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#AC1A2D]">
                        Core Deliverables
                      </span>
                      <ul className="space-y-1.5">
                        {svc.scopeOfWork.slice(0, 3).map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-[#AC1A2D]">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-3">
                      <img
                        src={resolveMediaUrl(svc.heroImage)}
                        alt={svc.title}
                        loading="lazy"
                        decoding="async"
                        className="h-36 w-full object-cover border border-white/15"
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
