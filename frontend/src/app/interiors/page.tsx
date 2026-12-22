import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getInteriorsSafe, resolveMediaUrl } from '@/lib/api';
import { InteriorExperienceWidget } from '@/components/InteriorExperienceWidget';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Interior Designs & 360° 3D Studio',
  description:
    'Interactive 360-degree interior design experience with live wall colour, flooring, furniture finish, and lighting customisation across 9 interior categories.',
};

export default async function InteriorsPage() {
  const interiors = await getInteriorsSafe();

  return (
    <div className="pt-20 bg-white">
      <section className="bg-[#F8F8F8] bg-blueprint-grid border-b border-[#E5E5E5] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-[1px] w-8 bg-[#AC1A2D]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#AC1A2D]">
              Interactive 360° Material Studio
            </span>
          </div>
          <h1 className="display-hero text-[#171717]">
            Interior{' '}
            <span className="font-editorial italic font-medium text-[#AC1A2D]">
              Design Experience
            </span>
          </h1>
          <p className="mt-4 text-base text-[#686868] max-w-2xl">
            Customize walls, flooring, cabinetry finishes, and lighting modes across nine
            specialized interior categories in real-time 3D.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20 border-b border-[#E5E5E5]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <InteriorExperienceWidget interiors={interiors} />
        </div>
      </section>

      {/* Interior Categories Grid */}
      <section className="py-16 lg:py-24 bg-[#F8F8F8]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="display-sub text-[#171717]">Interior Concept Library</h2>
              <p className="text-sm text-[#686868] mt-1">
                Concept design studies illustrating LAVINS bespoke carpentry, lighting, and material standards.
              </p>
            </div>
            <Link
              href="/get-a-quote?service=Interior%20Design%20%26%20Execution"
              className="inline-flex items-center gap-2 bg-[#AC1A2D] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#750F20] transition-colors"
            >
              Book Interior Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {interiors.map((item) => (
              <div key={item.slug} className="border border-[#E5E5E5] bg-white overflow-hidden">
                <div className="relative h-60 bg-[#EAEAEA]">
                  <img
                    src={resolveMediaUrl(item.afterImage)}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-[#171717]/90 text-white px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]">
                    {item.category}
                  </span>
                  {item.isConceptDesign && (
                    <span className="absolute top-3 right-3 bg-white/95 text-[#AC1A2D] border border-[#AC1A2D] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]">
                      Concept Design
                    </span>
                  )}
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="font-heading text-lg font-bold text-[#171717]">{item.title}</h3>
                  <p className="text-xs text-[#686868] leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
