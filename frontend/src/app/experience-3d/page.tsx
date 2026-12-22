import type { Metadata } from 'next';
import { getInteriorsSafe, getModelsSafe } from '@/lib/api';
import { Experience3DClient } from '@/components/Experience3DClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: '3D Experience',
  description:
    'Interactive 3D architectural studio: explore the luxury South Indian villa, step through the 7-stage construction sequence, and customize 3D interiors.',
};

export default async function Experience3DPage() {
  const [models, interiors] = await Promise.all([getModelsSafe(), getInteriorsSafe()]);

  return (
    <div className="pt-20 bg-white">
      <section className="bg-[#171717] text-white border-b border-[#2A2A2A] py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-[1px] w-8 bg-[#AC1A2D]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#AC1A2D]">
              LAVINS Interactive Architectural Lab
            </span>
          </div>
          <h1 className="display-hero text-white">
            3D{' '}
            <span className="font-editorial italic font-medium text-[#AC1A2D]">
              Experience
            </span>
          </h1>
          <p className="mt-4 text-base text-[#CCCCCC] max-w-2xl">
            Inspect our 3D architectural concepts in real time: orbit the luxury villa in day or
            evening illumination, scrub every construction milestone, or configure interior finishes.
          </p>
        </div>
      </section>

      <Experience3DClient models={models} interiors={interiors} />
    </div>
  );
}
