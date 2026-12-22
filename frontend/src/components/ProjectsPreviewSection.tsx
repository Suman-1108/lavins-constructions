import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, MapPin } from 'lucide-react';
import type { Project } from '@/types';
import { resolveMediaUrl } from '@/lib/api';

export function ProjectsPreviewSection({ projects }: { projects: Project[] }) {
  const featured = projects.slice(0, 6);

  return (
    <section
      data-scroll-reveal
      className="bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Header Matching Reference ("Discover / Featured Homes") */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
          <div>
            <span className="block font-heading text-2xl sm:text-3xl font-normal text-[#8E8E8E]">
              Discover
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#171717] mt-0.5">
              Featured Projects
            </h2>
          </div>

          <div className="max-w-md space-y-3">
            <p className="text-xs sm:text-sm text-[#686868] leading-relaxed">
              Each concept and development reflects structural integrity, tropical ventilation,
              and timeless architectural proportions across southern Tamil Nadu.
            </p>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#AC1A2D] hover:underline"
            >
              View Full Portfolio
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* 3-Column Rounded Architectural Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {featured.map((project) => (
            <article
              key={project.slug}
              className="group rounded-2xl border border-[#E5E5E5] bg-white p-3.5 transition-all duration-300 hover:border-[#171717] hover:shadow-xl"
            >
              <Link href={`/projects/${project.slug}`} className="block">
                <div className="relative h-56 sm:h-60 overflow-hidden rounded-xl bg-[#F8F8F8]">
                  <img
                    src={resolveMediaUrl(project.heroImage)}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span
                    className={`absolute top-3 left-3 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                      project.isConceptDesign
                        ? 'bg-white/95 text-[#AC1A2D]'
                        : 'bg-[#AC1A2D] text-white'
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
              </Link>

              <div className="pt-4 pb-1 px-1 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-heading text-base font-bold text-[#171717] group-hover:text-[#AC1A2D] transition-colors line-clamp-1">
                      <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                    </h3>
                    <p className="text-xs text-[#686868] mt-0.5 line-clamp-1">
                      {project.buildingType}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-bold text-[#171717]">
                    {project.location}
                  </span>
                </div>

                <div className="pt-2.5 border-t border-[#E5E5E5] flex items-center justify-between text-[11px] text-[#686868]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-[#AC1A2D]" />
                    {project.builtUpArea}
                  </span>
                  <span>{project.bhk !== 'N/A' ? project.bhk : project.category}</span>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="font-semibold text-[#AC1A2D] inline-flex items-center gap-0.5 hover:underline"
                  >
                    View
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
