import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { getServiceBySlugSafe, resolveMediaUrl } from '@/lib/api';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { service } = await getServiceBySlugSafe(slug);
  if (!service) return { title: 'Service Not Found' };
  return {
    title: service.title,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { service, relatedProjects } = await getServiceBySlugSafe(slug);

  if (!service) notFound();

  return (
    <div className="pt-20 bg-white">
      {/* Hero Banner */}
      <section className="relative bg-[#171717] text-white border-b border-[#2A2A2A]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#CCCCCC] hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#AC1A2D]" />
              All Services
            </Link>
            <div className="text-xs font-semibold uppercase tracking-[0.22em] text-[#AC1A2D]">
              Service {service.number}
            </div>
            <h1 className="display-section text-white">{service.title}</h1>
            <p className="text-base text-[#CCCCCC] leading-relaxed">{service.introduction}</p>
            <div className="pt-2">
              <Link
                href={`/get-a-quote?service=${encodeURIComponent(service.title)}`}
                className="inline-flex items-center gap-2 bg-[#AC1A2D] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#750F20] transition-colors"
              >
                Enquire About This Service
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <img
              src={resolveMediaUrl(service.heroImage)}
              alt={service.title}
              className="w-full h-[340px] sm:h-[440px] object-cover border border-white/15"
            />
          </div>
        </div>
      </section>

      {/* Scope of Work & Benefits */}
      <section className="py-16 lg:py-24 border-b border-[#E5E5E5]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="border border-[#E5E5E5] bg-[#F8F8F8] p-8 sm:p-10 space-y-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#AC1A2D]">
              Technical Scope
            </span>
            <h2 className="font-heading text-2xl font-bold text-[#171717]">Scope of Work</h2>
            <ul className="space-y-3.5">
              {service.scopeOfWork.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#171717]">
                  <span className="mt-1 h-4 w-4 bg-[#AC1A2D] text-white flex items-center justify-center shrink-0">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[#E5E5E5] bg-white p-8 sm:p-10 space-y-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#AC1A2D]">
              Client Value
            </span>
            <h2 className="font-heading text-2xl font-bold text-[#171717]">Key Benefits</h2>
            <ul className="space-y-3.5">
              {service.benefits.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#686868]">
                  <span className="mt-2 h-1.5 w-1.5 bg-[#AC1A2D] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Execution Process */}
      {service.executionProcess?.length > 0 && (
        <section className="bg-[#F8F8F8] py-16 lg:py-24 border-b border-[#E5E5E5]">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#AC1A2D]">
              Methodology
            </span>
            <h2 className="display-sub text-[#171717] mt-2 mb-10">Execution Process</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {service.executionProcess.map((st) => (
                <div key={st.step} className="bg-white border border-[#E5E5E5] p-6 space-y-3">
                  <span className="text-2xl font-bold text-[#AC1A2D]">{st.step}</span>
                  <h3 className="font-heading text-lg font-bold text-[#171717]">{st.title}</h3>
                  <p className="text-sm text-[#686868] leading-relaxed">{st.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Projects & FAQs */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-16">
          {relatedProjects.length > 0 && (
            <div>
              <h2 className="display-sub text-[#171717] mb-8">Related Concepts & Projects</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedProjects.map((proj) => (
                  <Link
                    key={proj.slug}
                    href={`/projects/${proj.slug}`}
                    className="group border border-[#E5E5E5] bg-white overflow-hidden hover:border-[#171717] transition-colors"
                  >
                    <img
                      src={resolveMediaUrl(proj.heroImage)}
                      alt={proj.title}
                      className="h-52 w-full object-cover"
                    />
                    <div className="p-5 space-y-2">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#AC1A2D]">
                        {proj.location} • {proj.status}
                      </span>
                      <h3 className="font-heading font-bold text-[#171717] group-hover:text-[#AC1A2D]">
                        {proj.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {service.faqs?.length > 0 && (
            <div className="max-w-3xl">
              <h2 className="display-sub text-[#171717] mb-6">Frequently Asked Questions</h2>
              <div className="divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
                {service.faqs.map((faq) => (
                  <div key={faq.question} className="py-5 space-y-2">
                    <h3 className="font-heading text-base font-bold text-[#171717]">
                      {faq.question}
                    </h3>
                    <p className="text-sm text-[#686868] leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="border border-[#E5E5E5] bg-[#171717] text-white p-8 sm:p-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-heading text-2xl font-bold">
                Discuss Your {service.title} Requirement
              </h3>
              <p className="text-sm text-[#CCCCCC] mt-1">
                Available across Tirunelveli, Thoothukudi, and Nagercoil.
              </p>
            </div>
            <Link
              href={`/get-a-quote?service=${encodeURIComponent(service.title)}`}
              className="inline-flex items-center gap-2 bg-[#AC1A2D] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#750F20] transition-colors shrink-0"
            >
              Request Consultation
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
