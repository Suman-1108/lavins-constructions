'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const BUILD_TIMELINE = [
  {
    month: '01',
    range: 'MONTHS 1–2',
    title: 'Survey & Blueprint',
    summary:
      'Total-station boundary verification, soil testing, architectural floor plans, Vastu alignment, and transparent technical BOQ sign-off.',
    deliverables: 'CAD survey map, 2D floor plans, structural & MEP drawings',
    inspection: 'Plot boundary & road-level datum check',
    status: 'Design & Approvals',
    image: '/lanvins-frames-webp/frame-000.webp',
  },
  {
    month: '03',
    range: 'MONTHS 2–3',
    title: 'Excavation & Grading',
    summary:
      'Site clearing, centerline peg marking, footing pit excavation, anti-termite treatment, and PCC bedding layer.',
    deliverables: 'Centerline grid, compacted earth pads, drainage slopes',
    inspection: 'Bearing stratum & pit depth verification',
    status: 'Site Earthwork',
    image: '/lanvins-frames-webp/frame-018.webp',
  },
  {
    month: '05',
    range: 'MONTHS 3–5',
    title: 'Foundation & Plinth',
    summary:
      'Isolated RCC footings, steel reinforcement tying, plinth beam casting, waterproofing membrane, and backfilling.',
    deliverables: 'Footing concrete pour, plinth beams, rising starter columns',
    inspection: 'Rebar spacing & cube strength test',
    status: 'Substructure Locked',
    image: '/lanvins-frames-webp/frame-032.webp',
  },
  {
    month: '08',
    range: 'MONTHS 5–8',
    title: 'Structure & Framing',
    summary:
      'Ground-floor columns, roof slab casting, upper-storey columns & masonry walls, staircase flight, and terrace waterproofing.',
    deliverables: 'Complete RCC framed envelope, brickwork, concealed conduits',
    inspection: 'Slab levelness, plumb alignment & curing check',
    status: 'Superstructure Complete',
    image: '/lanvins-frames-webp/frame-065.webp',
  },
  {
    month: '10',
    range: 'MONTHS 8–10',
    title: 'Exterior Enclose',
    summary:
      'Natural teak cladding, toughened glass balconies, roofing, waterproofing, and complete rough-in MEP systems.',
    deliverables: 'Teak cladding, UPVC/aluminium glazing, rough-in MEP',
    inspection: 'Rain-seal & pressure pipe test',
    status: '100% Weathertight',
    image: '/lanvins-frames-webp/frame-128.webp',
  },
  {
    month: '12',
    range: 'MONTHS 10–12',
    title: 'Interiors & Handover',
    summary:
      'Modular kitchen, wardrobes, linear false ceiling lights, stone flooring polish, exterior painting, and formal key handover.',
    deliverables: 'Complete bespoke joinery, fixtures, landscape & final keys',
    inspection: '72-point final quality walkthrough',
    status: 'Ready to Move In',
    image: '/lanvins-frames-webp/frame-196.webp',
  },
];

export function DragBuildSection() {
  const [idx, setIdx] = useState(4);
  const current = BUILD_TIMELINE[idx];

  return (
    <section
      id="drag-build"
      className="bg-white bg-blueprint-grid text-[#171717] py-20 lg:py-28 border-b border-[#E5E5E5]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-6 space-y-3">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#AC1A2D]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#AC1A2D]">
                Transparent Construction Schedule
              </span>
            </div>
            <h2 className="display-section text-[#171717]">
              Drag Through{' '}
              <span className="font-light text-[#686868]">Your Build.</span>
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-sm sm:text-base text-[#686868] max-w-xl leading-relaxed">
              Every phase carries defined deliverables, engineering inspections, and
              accountable timelines. Scrub the slider below to inspect each milestone.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 relative">
            <div className="overflow-hidden border border-[#E5E5E5] bg-[#141513] shadow-lg">
              <img
                key={current.month}
                src={current.image}
                alt={current.title}
                loading="lazy"
                decoding="async"
                className="w-full h-[300px] sm:h-[420px] object-cover transition-opacity duration-300"
              />
            </div>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-heading text-5xl sm:text-6xl font-bold text-[#171717] leading-none tabular-nums">
                {current.month}
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#AC1A2D]">
                Month Milestone
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#F8F8F8] border border-[#E5E5E5] p-7 sm:p-9 space-y-6">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#AC1A2D]">
                {current.range}
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#171717] mt-1">
                {current.title}
              </h3>
              <p className="text-sm text-[#686868] leading-relaxed mt-3">{current.summary}</p>
            </div>

            <dl className="space-y-3 pt-4 border-t border-[#E5E5E5] text-xs sm:text-sm">
              <div className="flex justify-between gap-4 py-1.5 border-b border-[#E5E5E5]">
                <dt className="text-[11px] uppercase tracking-[0.14em] text-[#686868]">
                  Deliverables
                </dt>
                <dd className="font-medium text-[#171717] text-right">{current.deliverables}</dd>
              </div>
              <div className="flex justify-between gap-4 py-1.5 border-b border-[#E5E5E5]">
                <dt className="text-[11px] uppercase tracking-[0.14em] text-[#686868]">
                  Inspection
                </dt>
                <dd className="font-medium text-[#171717] text-right">{current.inspection}</dd>
              </div>
              <div className="flex justify-between gap-4 py-1.5">
                <dt className="text-[11px] uppercase tracking-[0.14em] text-[#686868]">
                  Status
                </dt>
                <dd className="font-semibold text-[#AC1A2D] text-right">{current.status}</dd>
              </div>
            </dl>

            <div className="pt-2">
              <Link
                href="/get-a-quote"
                className="inline-flex items-center gap-2 bg-[#171717] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#AC1A2D] transition-colors"
              >
                Plan Your Timeline
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-4 space-y-5">
          <input
            type="range"
            min={0}
            max={BUILD_TIMELINE.length - 1}
            step={1}
            value={idx}
            onChange={(e) => setIdx(Number(e.target.value))}
            aria-label="Drag through build timeline months"
            className="w-full h-1.5 bg-[#E5E5E5] appearance-none cursor-ew-resize accent-[#AC1A2D]"
          />

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {BUILD_TIMELINE.map((stage, i) => (
              <button
                key={stage.month}
                type="button"
                onClick={() => setIdx(i)}
                className={`text-left py-2 border-t-2 transition-colors ${
                  idx === i
                    ? 'border-[#AC1A2D] text-[#171717]'
                    : 'border-transparent text-[#686868] hover:text-[#171717]'
                }`}
              >
                <span className="block text-[10px] font-bold tracking-[0.16em] text-[#AC1A2D]">
                  MONTH {stage.month}
                </span>
                <span className="block text-xs font-semibold mt-0.5 truncate">{stage.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
