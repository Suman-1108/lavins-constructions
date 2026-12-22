'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, MapPin } from 'lucide-react';
import type { LocationName, Project, Service } from '@/types';
import { resolveMediaUrl } from '@/lib/api';

interface ServiceLocationsSectionProps {
  projects: Project[];
  services: Service[];
}

const LOCATION_META: Record<
  LocationName,
  {
    subtitle: string;
    climateFocus: string;
    image: string;
    pinClass: string;
  }
> = {
  Tirunelveli: {
    subtitle: 'Villas, Residential & Interiors',
    climateFocus:
      'Thermal insulation, shaded verandahs, and cross-ventilated courtyard plans.',
    image: '/images/project-villa-concept.png',
    pinClass: 'lg:left-[16%] lg:top-[22%]',
  },
  Thoothukudi: {
    subtitle: 'Coastal Duplex & Commercial',
    climateFocus:
      'Salt-air resistant reinforcement detailing and weather-shield exterior finishes.',
    image: '/images/project-duplex-concept.png',
    pinClass: 'lg:left-[62%] lg:top-[22%]',
  },
  Nagercoil: {
    subtitle: 'Tropical Homes & Surveying',
    climateFocus:
      'Monsoon drainage detailing, stone plinths, and natural timber accents.',
    image: '/images/service-residential.png',
    pinClass: 'lg:left-[39%] lg:top-[52%]',
  },
};

// Generate deterministic architectural dot-matrix map grid (SVG dots)
function buildDotMatrix() {
  const dots: Array<{ cx: number; cy: number; highlight: boolean }> = [];
  for (let row = 0; row < 20; row++) {
    for (let col = 0; col < 44; col++) {
      const nx = col / 43;
      const ny = row / 19;
      // Organic Tamil Nadu / coastal landmass envelope inside the canvas
      const inCoast =
        nx > 0.08 + ny * 0.14 &&
        nx < 0.92 - Math.pow(ny - 0.35, 2) * 0.45 &&
        ny > 0.06 &&
        ny < 0.94;
      const waveCut = Math.sin(nx * 9 + ny * 5) > -0.65;
      if (inCoast && waveCut) {
        dots.push({
          cx: 20 + col * 22,
          cy: 18 + row * 21,
          highlight: (row + col) % 11 === 0,
        });
      }
    }
  }
  return dots;
}

export function ServiceLocationsSection({
  projects,
  services,
}: ServiceLocationsSectionProps) {
  const [selected, setSelected] = useState<LocationName>('Tirunelveli');
  const dots = useMemo(() => buildDotMatrix(), []);

  const locationProjects = projects.filter((p) => p.location === selected);
  const info = LOCATION_META[selected];

  return (
    <section className="bg-white text-[#171717] py-16 lg:py-24 border-b border-[#E5E5E5]">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-10">
        {/* Centered Header Matching Reference ("EXPLORE BY LOCATION") */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.26em] text-[#AC1A2D]">
            Southern Tamil Nadu Presence
          </span>
          <h2 className="display-section text-[#171717] uppercase tracking-tight">
            Explore By Location
          </h2>
          <p className="text-sm text-[#686868]">
            Select any location pin on our interactive service map to inspect regional
            capabilities, engineering approach, and projects.
          </p>
        </div>

        {/* Dotted Map Container with Floating Photo Pin Cards */}
        <div className="relative rounded-3xl border border-[#E5E5E5] bg-[#FAFAFB] overflow-hidden p-6 sm:p-8 lg:p-0 lg:h-[520px]">
          {/* Dotted Map SVG Backdrop */}
          <svg
            viewBox="0 0 1000 440"
            className="hidden lg:block absolute inset-0 h-full w-full object-cover pointer-events-none"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="pinGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#AC1A2D" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#AC1A2D" stopOpacity="0" />
              </radialGradient>
            </defs>

            {dots.map((d, i) => (
              <circle
                key={i}
                cx={d.cx}
                cy={d.cy}
                r={d.highlight ? 2.6 : 2.1}
                fill={d.highlight ? '#C7C9CE' : '#DCDFE4'}
              />
            ))}

            {/* Soft Glow Halos under the 3 Primary Hubs */}
            <circle cx="265" cy="180" r="95" fill="url(#pinGlow)" />
            <circle cx="645" cy="190" r="95" fill="url(#pinGlow)" />
            <circle cx="445" cy="335" r="95" fill="url(#pinGlow)" />
          </svg>

          {/* Floating Photo Pin Cards (Responsive Grid on Mobile, Map Coordinates on Desktop) */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:block gap-4 lg:h-full">
            {(['Tirunelveli', 'Thoothukudi', 'Nagercoil'] as LocationName[]).map((loc) => {
              const meta = LOCATION_META[loc];
              const isActive = selected === loc;
              return (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setSelected(loc)}
                  className={`lg:absolute ${meta.pinClass} text-left group focus:outline-none transition-transform duration-300 ${
                    isActive ? 'lg:scale-105 z-20' : 'hover:lg:scale-105 z-10'
                  }`}
                >
                  <div
                    className={`w-full lg:w-52 rounded-2xl bg-white p-2.5 shadow-lg border transition-colors ${
                      isActive
                        ? 'border-[#AC1A2D] ring-2 ring-[#AC1A2D]/20'
                        : 'border-[#E5E5E5] group-hover:border-[#171717]'
                    }`}
                  >
                    <div className="h-24 w-full overflow-hidden rounded-xl bg-[#F4F4F4]">
                      <img
                        src={meta.image}
                        alt={loc}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="pt-2.5 px-1 pb-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-heading text-sm font-bold text-[#171717]">
                          {loc}
                        </span>
                        <span
                          className={`h-2 w-2 rounded-full ${
                            isActive ? 'bg-[#AC1A2D]' : 'bg-[#D9D9D9]'
                          }`}
                        />
                      </div>
                      <p className="text-[11px] text-[#686868] truncate mt-0.5">
                        {meta.subtitle}
                      </p>
                    </div>
                  </div>
                  {/* Tooltip Pointer Triangle */}
                  <div className="hidden lg:flex justify-center -mt-[1px]">
                    <div
                      className={`h-3 w-3 rotate-45 bg-white border-r border-b ${
                        isActive ? 'border-[#AC1A2D]' : 'border-[#E5E5E5]'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Location Detail Strip */}
        <div className="rounded-2xl border border-[#E5E5E5] bg-[#F8F8F8] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#AC1A2D]">
              <MapPin className="h-4 w-4" />
              <span>Selected Region</span>
            </div>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#171717]">
              {selected}
            </h3>
            <p className="text-sm text-[#686868] leading-relaxed">{info.climateFocus}</p>
            <div className="pt-2">
              <Link
                href={`/get-a-quote?location=${encodeURIComponent(selected)}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#AC1A2D] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#750F20] transition-colors"
              >
                Enquire for {selected}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl bg-white border border-[#E5E5E5] p-5 space-y-2.5">
              <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#171717]">
                Available Services in {selected}
              </h4>
              <ul className="space-y-1.5 text-xs text-[#686868]">
                {services.slice(0, 5).map((svc) => (
                  <li key={svc.slug}>
                    <Link
                      href={`/services/${svc.slug}`}
                      className="hover:text-[#AC1A2D] transition-colors flex items-center justify-between"
                    >
                      <span className="truncate">{svc.title}</span>
                      <ArrowUpRight className="h-3 w-3 shrink-0 text-[#AC1A2D]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-white border border-[#E5E5E5] p-5 space-y-2.5">
              <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#171717]">
                Projects &amp; Concepts in {selected}
              </h4>
              {locationProjects.length > 0 ? (
                <div className="space-y-2">
                  {locationProjects.slice(0, 3).map((proj) => (
                    <Link
                      key={proj.slug}
                      href={`/projects/${proj.slug}`}
                      className="flex items-center gap-3 group"
                    >
                      <img
                        src={resolveMediaUrl(proj.heroImage)}
                        alt={proj.title}
                        loading="lazy"
                        decoding="async"
                        className="h-10 w-12 rounded-lg object-cover shrink-0 border border-[#E5E5E5]"
                      />
                      <div className="min-w-0">
                        <span className="block text-xs font-bold text-[#171717] group-hover:text-[#AC1A2D] truncate">
                          {proj.title}
                        </span>
                        <span className="block text-[10px] text-[#686868]">
                          {proj.builtUpArea}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[#686868]">
                  Contact our team to schedule a consultation in {selected}.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
