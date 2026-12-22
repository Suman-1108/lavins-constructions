import type { Metadata } from 'next';
import { getProjectsSafe } from '@/lib/api';
import { ProjectsCatalogClient } from '@/components/ProjectsCatalogClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Our Projects',
  description:
    'Explore LAVINS architectural portfolio and concept studies across residential homes, luxury villas, duplex houses, commercial spaces, and interiors in Tirunelveli, Thoothukudi, and Nagercoil.',
};

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; location?: string }>;
}) {
  const [projects, params] = await Promise.all([getProjectsSafe(), searchParams]);

  return (
    <div className="pt-20 bg-white">
      <section className="bg-[#F8F8F8] bg-blueprint-grid border-b border-[#E5E5E5] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-[1px] w-8 bg-[#AC1A2D]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#AC1A2D]">
              102 Houses Completed • Portfolio & Concept Archive
            </span>
          </div>
          <h1 className="display-hero text-[#171717]">
            Our{' '}
            <span className="font-editorial italic font-medium text-[#AC1A2D]">
              Projects
            </span>
          </h1>
          <p className="mt-4 text-base text-[#686868] max-w-2xl">
            Filter by building category, BHK configuration, or service location. Demonstration
            visuals below are transparently labeled as Concept Designs.
          </p>
        </div>
      </section>

      <ProjectsCatalogClient
        initialProjects={projects}
        initialCategory={params.category || 'All Projects'}
        initialLocation={params.location || 'All'}
      />
    </div>
  );
}
