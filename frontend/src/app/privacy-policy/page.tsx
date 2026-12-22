import type { Metadata } from 'next';
import { BRAND } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for LAVINS Constructions & Interiors.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-20 bg-white">
      <section className="bg-[#F8F8F8] border-b border-[#E5E5E5] py-16">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#AC1A2D]">
            Legal & Data Protection
          </span>
          <h1 className="display-section text-[#171717] mt-2">Privacy Policy</h1>
          <p className="text-sm text-[#686868] mt-2">
            LAVINS Constructions & Interiors • Effective Year: {new Date().getFullYear()}
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8 space-y-8 text-sm sm:text-base leading-relaxed text-[#686868]">
          <div className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-[#171717]">
              1. Information We Collect
            </h2>
            <p>
              When you submit a quotation request or contact form on this website, LAVINS
              Constructions & Interiors collects the personal and project details you provide,
              including your name, mobile number, email address, project location, area estimates,
              budget preferences, and optional floor plan or reference files.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-[#171717]">
              2. How We Use Your Information
            </h2>
            <p>
              Submitted information is used solely to prepare architectural and construction
              consultations, schedule site visits, issue quotations, and respond to your enquiries.
              We do not sell, rent, or distribute your contact information to third-party
              marketers.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-[#171717]">
              3. Uploaded Files & Security
            </h2>
            <p>
              Any floor plans, site sketches, or documents uploaded via our quote form are
              validated for file safety and stored securely for project review by authorized LAVINS
              team members only.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-[#171717]">
              4. Contact for Privacy Requests
            </h2>
            <p>
              To update or request deletion of your enquiry records, please email{' '}
              <a href={`mailto:${BRAND.email}`} className="text-[#AC1A2D] font-medium underline">
                {BRAND.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
