'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, MapPin } from 'lucide-react';
import type { Project } from '@/types';
import { resolveMediaUrl } from '@/lib/api';

const CATEGORIES = [
  'All Projects',
  'Residential',
  'Commercial',
  'Villas',
  'Duplex Houses',
  'Interior Designs',
  'Ongoing',
  'Completed',
];

const BHK_FILTERS = ['All', '2 BHK', '3 BHK', '4 BHK', '5 BHK'];
const LOCATION_FILTERS = ['All', 'Tirunelveli', 'Thoothukudi', 'Nagercoil'];

export function ProjectsCatalogClient({
  initialProjects,
  initialCategory = 'All Projects',
  initialLocation = 'All',
}: {
  initialProjects: Project[];
  initialCategory?: string;
  initialLocation?: string;
}) {
  const [category, setCategory] = useState(initialCategory);
  const [bhk, setBhk] = useState('All');
  const [location, setLocation] = useState(initialLocation);

  const filtered = useMemo(() => {
    return initialProjects.filter((p) => {
      if (category !== 'All Projects') {
        if (category === 'Ongoing' || category === 'Completed') {
          if (p.status !== category) return false;
        } else if (p.category !== category) {
          return false;
        }
      }
      if (bhk !== 'All' && p.bhk !== bhk) return false;
      if (location !== 'All' && p.location !== location) return false;
      return true;
    });
  }, [initialProjects, category, bhk, location]);

  return (
    <section className="py-14 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-10">
        {/* Filter Controls */}
        <div className="border border-[#E5E5E5] bg-[#F8F8F8] p-6 space-y-5">
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#686868] mb-2.5">
              Category & Status
            </span>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] border transition-colors ${
                    category === cat
                      ? 'bg-[#AC1A2D] border-[#AC1A2D] text-white'
                      : 'bg-white border-[#D9D9D9] text-[#171717] hover:border-[#171717]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#E5E5E5]">
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#686868] mb-2.5">
                Residential Configuration
              </span>
              <div className="flex flex-wrap gap-2">
                {BHK_FILTERS.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBhk(b)}
                    className={`px-3.5 py-1.5 text-xs font-semibold border transition-colors ${
                      bhk === b
                        ? 'bg-[#171717] border-[#171717] text-white'
                        : 'bg-white border-[#D9D9D9] text-[#171717] hover:border-[#171717]'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#686868] mb-2.5">
                Service Location
              </span>
              <div className="flex flex-wrap gap-2">
                {LOCATION_FILTERS.map((loc) => (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => setLocation(loc)}
                    className={`px-3.5 py-1.5 text-xs font-semibold border transition-colors ${
                      location === loc
                        ? 'bg-[#171717] border-[#171717] text-white'
                        : 'bg-white border-[#D9D9D9] text-[#171717] hover:border-[#171717]'
                    }`}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Project Grid */}
        {filtered.length === 0 ? (
          <div className="border border-[#E5E5E5] p-12 text-center space-y-4">
            <p className="text-base text-[#686868]">
              No projects match the selected filters right now.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('All Projects');
                setBhk('All');
                setLocation('All');
              }}
              className="bg-[#AC1A2D] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project) => (
              <article
                key={project.slug}
                className="group border border-[#E5E5E5] bg-white overflow-hidden hover:border-[#171717] transition-colors flex flex-col"
              >
                <Link href={`/projects/${project.slug}`} className="relative h-72 overflow-hidden bg-[#F8F8F8]">
                  <img
                    src={resolveMediaUrl(project.heroImage)}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="bg-[#171717]/90 text-white px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]">
                      {project.category}
                    </span>
                    <span className="bg-white/95 text-[#AC1A2D] border border-[#AC1A2D] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]">
                      {project.status}
                    </span>
                  </div>
                </Link>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs text-[#686868]">
                      <span className="inline-flex items-center gap-1 font-medium text-[#171717]">
                        <MapPin className="h-3.5 w-3.5 text-[#AC1A2D]" />
                        {project.location}
                      </span>
                      <span>{project.builtUpArea}</span>
                    </div>
                    <h2 className="font-heading text-xl font-bold text-[#171717] group-hover:text-[#AC1A2D] transition-colors">
                      <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                    </h2>
                    <p className="text-xs text-[#686868]">
                      {project.buildingType}
                      {project.bhk !== 'N/A' ? ` • ${project.bhk}` : ''}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E5E5E5] flex items-center justify-between">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#AC1A2D] hover:underline"
                    >
                      View Project
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
