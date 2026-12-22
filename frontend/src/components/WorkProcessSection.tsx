'use client';

import React, { useState } from 'react';
import { WORK_PROCESS_STAGES } from '@/lib/constants';

export function WorkProcessSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-white py-20 lg:py-28 border-b border-[#E5E5E5]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#E5E5E5]">
          <div>
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-[1px] w-8 bg-[#AC1A2D]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#AC1A2D]">
                Disciplined Delivery
              </span>
            </div>
            <h2 className="display-section text-[#171717]">
              Our 8-Stage{' '}
              <span className="font-editorial italic font-medium text-[#AC1A2D]">
                Work Process
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#686868] max-w-md">
            Select any milestone below to inspect how we take a project from initial dialogue
            to final handover.
          </p>
        </div>

        {/* Desktop Horizontal Connected Timeline */}
        <div className="hidden lg:block pt-14">
          <div className="relative">
            {/* Architectural connecting line */}
            <div className="absolute top-6 left-0 right-0 h-[1px] bg-[#E5E5E5]" />
            <div
              className="absolute top-6 left-0 h-[2px] bg-[#AC1A2D] transition-all duration-300"
              style={{ width: `${((active + 1) / WORK_PROCESS_STAGES.length) * 100}%` }}
            />

            <div className="grid grid-cols-8 gap-4 relative">
              {WORK_PROCESS_STAGES.map((stage, idx) => {
                const isSelected = idx === active;
                const isDone = idx <= active;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActive(idx)}
                    className="text-left group focus:outline-none"
                  >
                    <div
                      className={`h-12 w-12 flex items-center justify-center text-xs font-bold border transition-all duration-200 ${
                        isSelected
                          ? 'bg-[#AC1A2D] border-[#AC1A2D] text-white scale-105'
                          : isDone
                            ? 'bg-white border-[#AC1A2D] text-[#AC1A2D]'
                            : 'bg-white border-[#D9D9D9] text-[#686868] group-hover:border-[#171717]'
                      }`}
                    >
                      {stage.step}
                    </div>
                    <h3
                      className={`mt-5 text-sm font-bold leading-snug transition-colors ${
                        isSelected ? 'text-[#AC1A2D]' : 'text-[#171717]'
                      }`}
                    >
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#686868]">
                      {stage.detail}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Vertical Timeline */}
        <div className="lg:hidden pt-10 space-y-0 border-l border-[#E5E5E5] ml-4">
          {WORK_PROCESS_STAGES.map((stage, idx) => {
            const isSelected = idx === active;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setActive(idx)}
                className="relative pl-8 pb-8 text-left block w-full"
              >
                <span
                  className={`absolute -left-[13px] top-0 h-6 w-6 flex items-center justify-center text-[10px] font-bold border ${
                    isSelected
                      ? 'bg-[#AC1A2D] border-[#AC1A2D] text-white'
                      : 'bg-white border-[#D9D9D9] text-[#171717]'
                  }`}
                >
                  {stage.step}
                </span>
                <h3 className="text-base font-bold text-[#171717]">{stage.title}</h3>
                <p className="mt-1 text-xs text-[#686868] leading-relaxed">{stage.detail}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
