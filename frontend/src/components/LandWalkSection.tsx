'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { submitEnquiry } from '@/lib/api';

const STAGE_OPTIONS = ['I have land', 'Planning stage', 'Renovation / Interiors'] as const;
const LOCATION_OPTIONS = ['Tirunelveli', 'Thoothukudi', 'Nagercoil'] as const;

export function LandWalkSection() {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState<(typeof LOCATION_OPTIONS)[number]>('Tirunelveli');
  const [stage, setStage] = useState<(typeof STAGE_OPTIONS)[number]>('I have land');
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [enquiryId, setEnquiryId] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('type', 'contact');
      fd.append('website', website);
      fd.append('fullName', fullName);
      fd.append('mobile', mobile);
      fd.append('email', email);
      fd.append('location', location);
      fd.append('subject', `Site Walk Request — ${stage}`);
      fd.append(
        'message',
        `Site walk / consultation request from homepage (${stage}, ${location}).`
      );
      fd.append('consentAccepted', 'true');

      const res = await submitEnquiry(fd);
      if (res.success) {
        setEnquiryId(res.enquiryId);
        setFullName('');
        setMobile('');
        setEmail('');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-white text-[#171717] py-14 lg:py-16 border-b border-[#E5E5E5]">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#AC1A2D]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#AC1A2D]">
                Site Consultation &amp; Land Surveying
              </span>
            </div>
            <h2 className="display-section text-[#171717]">
              Let&apos;s Walk{' '}
              <span className="font-light text-[#686868]">Your Land.</span>
            </h2>
          </div>

          <ol className="space-y-4 text-sm text-[#686868] max-w-md border-t border-[#E5E5E5] pt-6">
            <li className="flex items-start gap-3">
              <span className="font-bold text-[#AC1A2D] tabular-nums">01</span>
              <span>On-site boundary, road-level &amp; feasibility walkthrough with our engineering team.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="font-bold text-[#AC1A2D] tabular-nums">02</span>
              <span>Clear scope outline and realistic timeline estimate within days of your visit.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="font-bold text-[#AC1A2D] tabular-nums">03</span>
              <span>Dedicated turnkey guidance across Tirunelveli, Thoothukudi, and Nagercoil.</span>
            </li>
          </ol>

          <Link
            href="/get-a-quote"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] hover:text-[#AC1A2D] transition-colors"
          >
            Need to upload floor plans or PDFs? Use the Full 5-Step Quote Wizard
            <ArrowRight className="h-4 w-4 text-[#AC1A2D]" />
          </Link>
        </div>

        <div className="lg:col-span-6">
          {enquiryId ? (
            <div className="bg-[#F8F8F8] border border-[#E5E5E5] p-10 space-y-4">
              <CheckCircle2 className="h-9 w-9 text-[#AC1A2D]" />
              <h3 className="font-heading text-2xl font-bold text-[#171717]">
                Site Walk Scheduled in Queue
              </h3>
              <p className="text-sm text-[#686868]">
                Thank you. Reference ID <strong className="text-[#171717]">{enquiryId}</strong>{' '}
                has been registered. Our engineering team will reach out shortly.
              </p>
              <button
                type="button"
                onClick={() => setEnquiryId('')}
                className="bg-[#171717] text-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em]"
              >
                New Request
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-[#F8F8F8] border border-[#E5E5E5] p-7 sm:p-10 space-y-5"
            >
              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#686868] mb-2">
                  Project Stage
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {STAGE_OPTIONS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setStage(item)}
                      className={`py-2.5 px-2 text-xs font-semibold border transition-colors ${
                        stage === item
                          ? 'bg-[#171717] text-white border-[#171717]'
                          : 'bg-white text-[#171717] border-[#D9D9D9] hover:border-[#171717]'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#686868] mb-2">
                  Location
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {LOCATION_OPTIONS.map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => setLocation(loc)}
                      className={`py-2.5 px-2 text-xs font-semibold border transition-colors ${
                        location === loc
                          ? 'bg-[#AC1A2D] text-white border-[#AC1A2D]'
                          : 'bg-white text-[#171717] border-[#D9D9D9] hover:border-[#171717]'
                      }`}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#686868] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="w-full bg-white border border-[#D9D9D9] px-3.5 py-2.5 text-sm focus:border-[#AC1A2D] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#686868] mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full bg-white border border-[#D9D9D9] px-3.5 py-2.5 text-sm focus:border-[#AC1A2D] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#686868] mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-white border border-[#D9D9D9] px-3.5 py-2.5 text-sm focus:border-[#AC1A2D] focus:outline-none"
                />
              </div>

              {error && (
                <p className="text-xs text-[#AC1A2D] border border-[#AC1A2D] px-3 py-2 bg-[#AC1A2D]/5">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#AC1A2D] py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#750F20] disabled:opacity-60 transition-colors"
              >
                {submitting ? 'Submitting...' : 'Book My Site Walk'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
