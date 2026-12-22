import React from 'react';
import {
  Award,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  HeartHandshake,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '@/lib/constants';

const ICONS = [
  Award,
  Building2,
  Layers,
  Compass,
  ShieldCheck,
  CheckCircle2,
  HeartHandshake,
  Clock,
];

export function WhyChooseSection() {
  const highlights = WHY_CHOOSE_ITEMS.slice(0, 6);

  return (
    <section
      data-scroll-reveal
      className="bg-white py-12 sm:py-16 px-3 sm:px-6"
    >
      {/* Signature Brand-Red Framed Dark Monolithic Showcase (adapted from reference layout without fake testimonials) */}
      <div className="mx-auto max-w-[1400px] rounded-[28px] bg-[#AC1A2D] p-6 sm:p-10 lg:p-12 text-white shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80">
              Engineering &amp; Design Standards
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-normal mt-1">
              Why Families <span className="font-bold">Trust LAVINS</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-white/85 max-w-md leading-relaxed">
            Over 11 years of construction discipline, combining transparent engineering
            workflows, durable materials, and end-to-end accountability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {highlights.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={item.title}
                className="group rounded-2xl bg-[#111214] p-7 border border-white/10 flex flex-col justify-between gap-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between">
                  <div className="h-10 w-10 rounded-xl bg-[#AC1A2D]/15 border border-[#AC1A2D]/40 flex items-center justify-center text-[#AC1A2D]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-bold tracking-[0.2em] text-white/40 tabular-nums">
                    0{idx + 1}
                  </span>
                </div>

                <div>
                  <h3 className="font-heading text-lg font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#B8B8B8]">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-white/70">
                  <span>LAVINS Quality Standard</span>
                  <span className="h-1.5 w-6 rounded-full bg-[#AC1A2D]" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
