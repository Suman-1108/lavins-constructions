import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import { getSettingsSafe } from '@/lib/api';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Founded in 2015 by an Infosys Chennai alumnus, LAVINS Constructions & Interiors has 11+ years of experience and 102 completed houses across Tirunelveli, Thoothukudi, and Nagercoil.',
};

export default async function AboutPage() {
  const settings = await getSettingsSafe();

  const values = [
    {
      title: 'Structural Integrity First',
      text: 'Every design prioritizes soil stability, reinforcement accuracy, and long-term durability.',
    },
    {
      title: 'Engineering & IT Discipline',
      text: 'Structured scheduling, transparent tracking, and clear communication from our Infosys-rooted leadership.',
    },
    {
      title: 'Single-Roof Accountability',
      text: 'Surveying, architectural planning, construction, and interior execution unified in one accountable team.',
    },
    {
      title: 'Transparent Practices',
      text: 'Clear material specifications, stage milestones, and honest client guidance at every step.',
    },
  ];

  return (
    <div className="pt-20 bg-white">
      {/* Page Hero */}
      <section className="bg-[#F8F8F8] bg-blueprint-grid border-b border-[#E5E5E5] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#AC1A2D]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#AC1A2D]">
                About LAVINS • Established 2015
              </span>
            </div>
            <h1 className="display-hero text-[#171717]">
              Building Trust{' '}
              <span className="font-editorial italic font-medium text-[#AC1A2D]">
                Since 2015.
              </span>
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#686868] max-w-2xl">
              Your Vision. Our Expertise. A Stronger Future. With {settings.stats.yearsExperience}+
              years of experience and {settings.stats.housesCompleted} houses completed, LAVINS
              Constructions & Interiors blends engineering rigor with refined residential and
              commercial design.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="border border-[#E5E5E5] bg-white p-6">
              <span className="block text-4xl font-bold text-[#AC1A2D]">
                {settings.stats.yearsExperience}+
              </span>
              <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] mt-2">
                Years Experience
              </span>
            </div>
            <div className="border border-[#E5E5E5] bg-white p-6">
              <span className="block text-4xl font-bold text-[#171717]">
                {settings.stats.housesCompleted}
              </span>
              <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] mt-2">
                Houses Completed
              </span>
            </div>
            <div className="border border-[#E5E5E5] bg-white p-6">
              <span className="block text-4xl font-bold text-[#171717]">
                {settings.stats.projectsCompleted}
              </span>
              <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] mt-2">
                Completed Projects
              </span>
            </div>
            <div className="border border-[#E5E5E5] bg-white p-6">
              <span className="block text-4xl font-bold text-[#AC1A2D]">
                0{settings.stats.ongoingProjects}
              </span>
              <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] mt-2">
                Ongoing Projects
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Story & Journey */}
      <section className="py-20 lg:py-28 border-b border-[#E5E5E5]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <img
              src="/images/service-planning.png"
              alt="LAVINS Architectural Planning & Engineering Studio"
              className="w-full h-[420px] sm:h-[500px] object-cover border border-[#E5E5E5]"
            />
          </div>
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#AC1A2D]">
              Founder Story & Company Journey
            </span>
            <h2 className="display-section text-[#171717]">
              Systems Thinking Meets{' '}
              <span className="font-editorial italic font-medium text-[#AC1A2D]">
                Architectural Craft.
              </span>
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#686868]">
              <p>
                LAVINS Constructions & Interiors is a construction and interior solutions company
                established in 2015, with over 11 years of experience in the construction industry.
              </p>
              <p>
                Founded by an IT graduate entrepreneur with professional experience at{' '}
                <strong className="text-[#171717]">Infosys, Chennai</strong>, LAVINS began with a
                vision to bring process transparency, modern project management, and engineering
                quality into residential and commercial construction.
              </p>
              <p>
                Over the years, LAVINS expanded into interior designing, architectural planning,
                and land surveying services—offering comprehensive solutions under one roof. With
                102 houses completed and a growing portfolio across Tirunelveli, Thoothukudi, and
                Nagercoil, we transform our clients&apos; visions into enduring spaces.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[#171717] text-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="border border-white/15 p-8 sm:p-10 space-y-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#AC1A2D]">
              01 • Our Vision
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold">
              Trusted Excellence in Every Structure
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-[#CCCCCC]">
              To become one of the most trusted and recognised construction and interior solutions
              companies, delivering excellence through innovation, quality and customer
              satisfaction.
            </p>
          </div>
          <div className="border border-white/15 p-8 sm:p-10 space-y-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#AC1A2D]">
              02 • Our Mission
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold">
              Precision Planning to Transparent Delivery
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-[#CCCCCC]">
              To turn our customers&apos; dreams into reality through high-quality construction,
              creative interior solutions and reliable surveying services supported by professional
              expertise, modern technology and transparent business practices.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values & Service Locations */}
      <section className="py-20 lg:py-24 border-b border-[#E5E5E5]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-16">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#AC1A2D]">
              Guiding Principles
            </span>
            <h2 className="display-section text-[#171717] mt-2">Core Values</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
              {values.map((v) => (
                <div key={v.title} className="border border-[#E5E5E5] p-6 bg-[#F8F8F8] space-y-3">
                  <CheckCircle2 className="h-5 w-5 text-[#AC1A2D]" />
                  <h3 className="font-heading text-lg font-bold text-[#171717]">{v.title}</h3>
                  <p className="text-sm text-[#686868] leading-relaxed">{v.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-[#E5E5E5] bg-[#F8F8F8] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#AC1A2D]">
                <MapPin className="h-4 w-4" />
                <span>Service Locations</span>
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#171717]">
                Tirunelveli • Thoothukudi (Tuticorin) • Nagercoil
              </h3>
              <p className="text-sm text-[#686868]">
                Serving residential, villa, commercial, interior, and surveying clients across
                southern Tamil Nadu.
              </p>
            </div>
            <Link
              href="/get-a-quote"
              className="inline-flex items-center gap-2.5 bg-[#AC1A2D] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#750F20] transition-colors shrink-0"
            >
              Start Your Project
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
