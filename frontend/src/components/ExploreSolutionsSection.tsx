import React from 'react';
import Link from 'next/link';
import { ArrowRight, Building2, Compass, Home, Layers } from 'lucide-react';

const REGION_CARDS = [
  {
    name: 'Tirunelveli',
    subtitle: 'Villas, Residential & Interiors',
    image: '/images/project-villa-concept.png',
    href: '/projects?location=Tirunelveli',
  },
  {
    name: 'Thoothukudi',
    subtitle: 'Coastal Duplexes & Commercial',
    image: '/images/project-duplex-concept.png',
    href: '/projects?location=Thoothukudi',
  },
  {
    name: 'Nagercoil',
    subtitle: 'Tropical Homes & Custom Builds',
    image: '/images/service-residential.png',
    href: '/projects?location=Nagercoil',
  },
];

const PACKAGE_CARDS = [
  {
    title: 'Residential',
    subtitle: 'Custom homes & villas',
    href: '/services/residential-building-construction',
    icon: Home,
  },
  {
    title: 'Commercial',
    subtitle: 'Retail & office spaces',
    href: '/services/commercial-building-construction',
    icon: Building2,
  },
  {
    title: 'Interiors',
    subtitle: 'Modular & bespoke rooms',
    href: '/interiors',
    icon: Layers,
  },
  {
    title: 'Turnkey',
    subtitle: 'Design to final handover',
    href: '/services/turnkey-construction-solutions',
    icon: Compass,
  },
];

export function ExploreSolutionsSection() {
  return (
    <section className="bg-white text-[#171717] py-12 lg:py-16 border-b border-[#E5E5E5]">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-10">
        {/* Top Row: Left Editorial Intro + Right 3 Rounded Location Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-4 space-y-5">
            <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-[#AC1A2D]">
              Regional Expertise
            </span>
            <h2 className="display-section text-[#171717]">
              Explore Our Builds
              <br />
              Your Way
            </h2>
            <p className="text-sm text-[#686868] leading-relaxed max-w-xs">
              From modern residential villas to commercial complexes, explore projects
              tailored across southern Tamil Nadu.
            </p>
            <div className="pt-1">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-[#171717] px-6 py-3 text-xs font-semibold text-[#171717] hover:bg-[#171717] hover:text-white transition-colors"
              >
                <span>View All Projects</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {REGION_CARDS.map((card) => (
              <Link
                key={card.name}
                href={card.href}
                className="group relative overflow-hidden rounded-2xl aspect-[4/4.3] bg-[#141513] shadow-sm"
              >
                <img
                  src={card.image}
                  alt={`${card.name} — ${card.subtitle}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-2 text-white">
                  <div>
                    <h3 className="font-heading text-lg font-bold leading-tight">
                      {card.name}
                    </h3>
                    <p className="text-[11px] text-white/80 mt-0.5">{card.subtitle}</p>
                  </div>
                  <span className="h-8 w-8 shrink-0 rounded-full bg-white text-[#171717] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Banner Strip: Soft Architectural Backdrop + Left Heading + 4 White Icon Cards */}
        <div className="relative overflow-hidden rounded-3xl border border-[#E5E5E5] bg-[#F4F4F2]">
          <img
            src="/lanvins-frames-webp/frame-128.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F8F8F8]/95 via-[#F8F8F8]/85 to-[#F8F8F8]/75" />

          <div className="relative z-10 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4">
              <h3 className="font-heading text-2xl sm:text-3xl font-bold leading-[1.15] tracking-tight text-[#171717]">
                Custom Build
                <br />
                Solutions for
                <br />
                <span className="text-[#AC1A2D]">Every Vision</span>
              </h3>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
              {PACKAGE_CARDS.map((pkg) => {
                const Icon = pkg.icon;
                return (
                  <Link
                    key={pkg.title}
                    href={pkg.href}
                    className="group rounded-2xl bg-white/95 backdrop-blur-sm border border-[#E5E5E5] p-5 text-center shadow-sm hover:border-[#AC1A2D] hover:-translate-y-0.5 transition-all"
                  >
                    <div className="mx-auto mb-3 h-10 w-10 rounded-xl bg-[#F8F8F8] flex items-center justify-center text-[#171717] group-hover:bg-[#AC1A2D] group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5 stroke-[1.6]" />
                    </div>
                    <h4 className="font-heading text-sm font-bold text-[#171717]">
                      {pkg.title}
                    </h4>
                    <p className="text-[11px] text-[#686868] mt-1 leading-snug">
                      {pkg.subtitle}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
