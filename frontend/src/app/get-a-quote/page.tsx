import type { Metadata } from 'next';
import { getServicesSafe } from '@/lib/api';
import { QuoteWizardClient } from '@/components/QuoteWizardClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Get a Quote',
  description:
    'Request a tailored construction, interior design, architectural planning, or land surveying quotation from LAVINS Constructions & Interiors.',
};

export default async function GetAQuotePage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; location?: string }>;
}) {
  const [services, params] = await Promise.all([getServicesSafe(), searchParams]);

  return (
    <div className="pt-20 bg-white">
      <section className="bg-[#F8F8F8] bg-blueprint-grid border-b border-[#E5E5E5] py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-[1px] w-8 bg-[#AC1A2D]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#AC1A2D]">
              Project Estimation & Consultation
            </span>
          </div>
          <h1 className="display-hero text-[#171717]">
            Get a{' '}
            <span className="font-editorial italic font-medium text-[#AC1A2D]">Quote</span>
          </h1>
          <p className="mt-4 text-base text-[#686868] max-w-2xl">
            Complete the five-step architectural brief below. Our engineering team will review
            your plot dimensions, scope, and timeline to prepare a detailed proposal.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <QuoteWizardClient
            services={services.map((s) => s.title)}
            initialService={params.service}
            initialLocation={params.location}
          />
        </div>
      </section>
    </div>
  );
}
