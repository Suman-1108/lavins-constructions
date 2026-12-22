'use client';

import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { submitEnquiry } from '@/lib/api';

export function ContactFormClient() {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('Tirunelveli');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(true);
  const [website, setWebsite] = useState(''); // Honeypot

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successId, setSuccessId] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const fd = new FormData();
      fd.append('type', 'contact');
      fd.append('fullName', fullName);
      fd.append('mobile', mobile);
      fd.append('email', email);
      fd.append('location', location);
      fd.append('subject', subject);
      fd.append('message', message);
      fd.append('consentAccepted', String(consent));
      fd.append('website', website);

      const res = await submitEnquiry(fd);
      if (res.success) {
        setSuccessId(res.enquiryId);
        setFullName('');
        setMobile('');
        setEmail('');
        setSubject('');
        setMessage('');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send message right now.');
    } finally {
      setSubmitting(false);
    }
  };

  if (successId) {
    return (
      <div className="border border-[#E5E5E5] bg-[#F8F8F8] p-10 space-y-4">
        <CheckCircle2 className="h-10 w-10 text-[#AC1A2D]" />
        <h2 className="font-heading text-2xl font-bold text-[#171717]">
          Message Received Successfully
        </h2>
        <p className="text-sm text-[#686868]">
          Thank you for contacting LAVINS Constructions & Interiors. Your reference ID is{' '}
          <strong className="text-[#171717]">{successId}</strong>. Our team will respond shortly.
        </p>
        <button
          type="button"
          onClick={() => setSuccessId('')}
          className="bg-[#171717] text-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em]"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-[#E5E5E5] bg-white p-8 sm:p-10 space-y-6">
      <div className="pb-4 border-b border-[#E5E5E5]">
        <h2 className="font-heading text-2xl font-bold text-[#171717]">Send Us a Message</h2>
        <p className="text-sm text-[#686868] mt-1">
          Have a general question or want to schedule a site consultation? Write to us below.
        </p>
      </div>

      {/* Honeypot */}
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#171717] mb-2">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full border border-[#D9D9D9] px-4 py-3 text-sm focus:border-[#AC1A2D] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#171717] mb-2">
            Mobile Number *
          </label>
          <input
            type="tel"
            required
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="w-full border border-[#D9D9D9] px-4 py-3 text-sm focus:border-[#AC1A2D] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#171717] mb-2">
            Email Address *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full border border-[#D9D9D9] px-4 py-3 text-sm focus:border-[#AC1A2D] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#171717] mb-2">
            Project Location
          </label>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full border border-[#D9D9D9] bg-white px-4 py-3 text-sm focus:border-[#AC1A2D] focus:outline-none"
          >
            <option value="Tirunelveli">Tirunelveli</option>
            <option value="Thoothukudi">Thoothukudi (Tuticorin)</option>
            <option value="Nagercoil">Nagercoil</option>
            <option value="Other Tamil Nadu">Other Tamil Nadu Location</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#171717] mb-2">
          Subject
        </label>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Residential construction / Interior design / Surveying"
          className="w-full border border-[#D9D9D9] px-4 py-3 text-sm focus:border-[#AC1A2D] focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#171717] mb-2">
          Message *
        </label>
        <textarea
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your plot, space, or design goals..."
          className="w-full border border-[#D9D9D9] px-4 py-3 text-sm focus:border-[#AC1A2D] focus:outline-none"
        />
      </div>

      <label className="flex items-start gap-3 text-xs text-[#686868] cursor-pointer">
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 accent-[#AC1A2D]"
        />
        <span>
          I consent to LAVINS Constructions & Interiors contacting me regarding this enquiry in
          accordance with the Privacy Policy.
        </span>
      </label>

      {error && (
        <div className="border border-[#AC1A2D] bg-[#AC1A2D]/5 px-4 py-3 text-sm text-[#AC1A2D]">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center gap-2.5 bg-[#AC1A2D] px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#750F20] disabled:opacity-60 transition-colors"
      >
        <Send className="h-4 w-4" />
        {submitting ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  );
}
