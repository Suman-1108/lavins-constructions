import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getServicesSafe, resolveMediaUrl } from '@/lib/api';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Residential & commercial construction, interior design, architectural planning, land surveying, renovation, turnkey solutions, and luxury villas across Tirunelveli, Thoothukudi, and Nagercoil.',
};

export default async function ServicesPage() {
  const services = await getServicesSafe();

  return (
    <div className="pt-20 bg-white">
      <section className="bg-[#F8F8F8] bg-blueprint-grid border-b border-[#E5E5E5] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-[1px] w-8 bg-[#AC1A2D]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#AC1A2D]">
              End-to-End Capabilities
            </span>
          </div>
          <h1 className="display-hero text-[#171717] max-w-4xl">
            Comprehensive Building &{' '}
            <span className="font-editorial italic font-medium text-[#AC1A2D]">
              Interior Solutions
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#686868] max-w-2xl">
            From land surveying and architectural blueprints to structural execution and bespoke
            interior fit-outs under one roof.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <article
              key={service.slug}
              className="group border border-[#E5E5E5] bg-white overflow-hidden hover:border-[#171717] transition-colors flex flex-col"
            >
              <Link href={`/services/${service.slug}`} className="block relative h-72 overflow-hidden bg-[#F8F8F8]">
                <img
                  src={resolveMediaUrl(service.heroImage)}
                  alt={service.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 bg-[#171717] text-white px-3 py-1 text-xs font-semibold tracking-[0.16em]">
                  {service.number}
                </span>
              </Link>
              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <h2 className="font-heading text-2xl font-bold text-[#171717] group-hover:text-[#AC1A2D] transition-colors">
                    <Link href={`/services/${service.slug}`}>{service.title}</Link>
                  </h2>
                  <p className="text-sm text-[#686868] leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E5E5E5] flex items-center justify-between">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#AC1A2D] hover:underline"
                  >
                    Service Details
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/get-a-quote?service=${encodeURIComponent(service.title)}`}
                    className="text-xs font-semibold uppercase tracking-[0.14em] text-[#171717] hover:text-[#AC1A2D]"
                  >
                    Get a Quote
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
