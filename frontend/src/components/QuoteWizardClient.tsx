'use client';

import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, FileUp, Trash2 } from 'lucide-react';
import { submitEnquiry } from '@/lib/api';

const STEPS = [
  'Personal Information',
  'Project Information',
  'Budget & Timeline',
  'Documents',
  'Review & Submit',
];

const ALLOWED_FILE_TYPES = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];

export function QuoteWizardClient({
  services,
  initialService = '',
  initialLocation = 'Tirunelveli',
}: {
  services: string[];
  initialService?: string;
  initialLocation?: string;
}) {
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [enquiryId, setEnquiryId] = useState('');

  // Form State
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot

  const [location, setLocation] = useState(initialLocation || 'Tirunelveli');
  const [serviceRequired, setServiceRequired] = useState(
    initialService || services[0] || 'Residential Building Construction'
  );
  const [propertyType, setPropertyType] = useState('Independent House / Villa');
  const [constructionType, setConstructionType] = useState('New Construction');
  const [floors, setFloors] = useState('G + 1');
  const [bhk, setBhk] = useState('3 BHK');
  const [plotArea, setPlotArea] = useState('');
  const [builtUpArea, setBuiltUpArea] = useState('');

  const [budgetInr, setBudgetInr] = useState('₹40 Lakhs – ₹75 Lakhs');
  const [expectedStartDate, setExpectedStartDate] = useState('');
  const [preferredCompletionDate, setPreferredCompletionDate] = useState('');
  const [additionalRequirements, setAdditionalRequirements] = useState('');

  const [files, setFiles] = useState<File[]>([]);
  const [consentAccepted, setConsentAccepted] = useState(false);

  const validateCurrentStep = () => {
    setError('');
    if (step === 0) {
      if (fullName.trim().length < 2) return 'Please enter your full name.';
      if (!/^[+]?[0-9\s-]{8,16}$/.test(mobile.trim()))
        return 'Please enter a valid mobile number (8–16 digits).';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
        return 'Please enter a valid email address.';
    }
    if (step === 1) {
      if (!location || !serviceRequired) return 'Please select your project location and service.';
    }
    return '';
  };

  const handleNext = () => {
    const err = validateCurrentStep();
    if (err) {
      setError(err);
      return;
    }
    setStep((s) => Math.min(STEPS.length - 1, s + 1));
  };

  const handleFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError('');
    const selected = Array.from(e.target.files || []);
    const valid: File[] = [];
    for (const file of selected) {
      if (!ALLOWED_FILE_TYPES.includes(file.type)) {
        setError('Only PDF, JPG, PNG, or WEBP files are accepted.');
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        setError(`"${file.name}" exceeds the 10 MB size limit.`);
        return;
      }
      valid.push(file);
    }
    setFiles((prev) => [...prev, ...valid].slice(0, 5));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!consentAccepted) {
      setError('Please accept the privacy consent to submit your enquiry.');
      return;
    }

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('type', 'quote');
      fd.append('website', website);
      fd.append('fullName', fullName);
      fd.append('mobile', mobile);
      fd.append('email', email);
      fd.append('location', location);
      fd.append('serviceRequired', serviceRequired);
      fd.append('propertyType', propertyType);
      fd.append('constructionType', constructionType);
      fd.append('floors', floors);
      fd.append('bhk', bhk);
      fd.append('plotArea', plotArea);
      fd.append('builtUpArea', builtUpArea);
      fd.append('budgetInr', budgetInr);
      fd.append('expectedStartDate', expectedStartDate);
      fd.append('preferredCompletionDate', preferredCompletionDate);
      fd.append('additionalRequirements', additionalRequirements);
      fd.append('consentAccepted', String(consentAccepted));
      files.forEach((f) => fd.append('documents', f));

      const res = await submitEnquiry(fd);
      if (res.success && res.enquiryId) {
        setEnquiryId(res.enquiryId);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Submission failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (enquiryId) {
    return (
      <div className="border border-[#E5E5E5] bg-[#F8F8F8] p-10 sm:p-14 space-y-5">
        <CheckCircle2 className="h-12 w-12 text-[#AC1A2D]" />
        <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#AC1A2D]">
          Enquiry Registered
        </span>
        <h2 className="font-heading text-3xl font-bold text-[#171717]">
          Thank You, {fullName}.
        </h2>
        <p className="text-base text-[#686868] leading-relaxed max-w-xl">
          Your project quote enquiry has been saved and assigned reference ID{' '}
          <strong className="text-[#171717]">{enquiryId}</strong>. An acknowledgement email has
          been queued for <strong className="text-[#171717]">{email}</strong>.
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => {
              setEnquiryId('');
              setStep(0);
            }}
            className="bg-[#171717] text-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em]"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-[#E5E5E5] bg-white">
      {/* Step Progress Header */}
      <div className="grid grid-cols-5 border-b border-[#E5E5E5] bg-[#F8F8F8]">
        {STEPS.map((label, idx) => {
          const isCurrent = idx === step;
          const isDone = idx < step;
          return (
            <button
              key={label}
              type="button"
              onClick={() => {
                if (idx < step) setStep(idx);
              }}
              className={`p-3 sm:p-4 text-left border-r last:border-r-0 border-[#E5E5E5] transition-colors ${
                isCurrent ? 'bg-[#171717] text-white' : isDone ? 'bg-white text-[#AC1A2D]' : 'text-[#686868]'
              }`}
            >
              <span className="block text-[10px] font-bold tracking-[0.16em]">0{idx + 1}</span>
              <span className="hidden sm:block text-xs font-semibold mt-0.5 truncate">{label}</span>
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} className="p-6 sm:p-10 space-y-6">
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

        {step === 0 && (
          <div className="space-y-5">
            <h2 className="font-heading text-2xl font-bold text-[#171717]">
              Step 1 — Personal Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full border border-[#D9D9D9] px-4 py-3 text-sm focus:border-[#AC1A2D] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] mb-2">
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
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] mb-2">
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
          </div>
        )}

        {step === 1 && (
          <div className="space-y-5">
            <h2 className="font-heading text-2xl font-bold text-[#171717]">
              Step 2 — Project Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] mb-2">
                  Project Location *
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
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] mb-2">
                  Service Required *
                </label>
                <select
                  value={serviceRequired}
                  onChange={(e) => setServiceRequired(e.target.value)}
                  className="w-full border border-[#D9D9D9] bg-white px-4 py-3 text-sm focus:border-[#AC1A2D] focus:outline-none"
                >
                  {services.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] mb-2">
                  Property Type
                </label>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full border border-[#D9D9D9] bg-white px-4 py-3 text-sm"
                >
                  <option>Independent House / Villa</option>
                  <option>Duplex Residence</option>
                  <option>Commercial Building</option>
                  <option>Apartment / Interior Fit-out</option>
                  <option>Open Land / Plot</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] mb-2">
                  Construction Type
                </label>
                <select
                  value={constructionType}
                  onChange={(e) => setConstructionType(e.target.value)}
                  className="w-full border border-[#D9D9D9] bg-white px-4 py-3 text-sm"
                >
                  <option>New Construction</option>
                  <option>Turnkey Design + Build + Interiors</option>
                  <option>Interior Design Only</option>
                  <option>Renovation & Remodelling</option>
                  <option>Architectural Planning / Surveying Only</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] mb-2">
                  Number of Floors
                </label>
                <select
                  value={floors}
                  onChange={(e) => setFloors(e.target.value)}
                  className="w-full border border-[#D9D9D9] bg-white px-4 py-3 text-sm"
                >
                  <option>Ground Floor</option>
                  <option>G + 1</option>
                  <option>G + 2</option>
                  <option>G + 3 or More</option>
                  <option>Not Applicable</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] mb-2">
                  BHK Configuration
                </label>
                <select
                  value={bhk}
                  onChange={(e) => setBhk(e.target.value)}
                  className="w-full border border-[#D9D9D9] bg-white px-4 py-3 text-sm"
                >
                  <option>2 BHK</option>
                  <option>3 BHK</option>
                  <option>4 BHK</option>
                  <option>5 BHK</option>
                  <option>Commercial / N/A</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] mb-2">
                  Plot Area (Sq. Ft. / Cents)
                </label>
                <input
                  type="text"
                  value={plotArea}
                  onChange={(e) => setPlotArea(e.target.value)}
                  placeholder="e.g., 2,400 Sq. Ft."
                  className="w-full border border-[#D9D9D9] px-4 py-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] mb-2">
                  Expected Built-up Area (Sq. Ft.)
                </label>
                <input
                  type="text"
                  value={builtUpArea}
                  onChange={(e) => setBuiltUpArea(e.target.value)}
                  placeholder="e.g., 2,200 Sq. Ft."
                  className="w-full border border-[#D9D9D9] px-4 py-3 text-sm"
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <h2 className="font-heading text-2xl font-bold text-[#171717]">
              Step 3 — Budget & Timeline
            </h2>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] mb-2">
                Expected Budget (INR)
              </label>
              <select
                value={budgetInr}
                onChange={(e) => setBudgetInr(e.target.value)}
                className="w-full border border-[#D9D9D9] bg-white px-4 py-3 text-sm"
              >
                <option>Under ₹25 Lakhs</option>
                <option>₹25 Lakhs – ₹40 Lakhs</option>
                <option>₹40 Lakhs – ₹75 Lakhs</option>
                <option>₹75 Lakhs – ₹1.2 Crore</option>
                <option>Above ₹1.2 Crore</option>
              </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] mb-2">
                  Expected Starting Date
                </label>
                <input
                  type="date"
                  value={expectedStartDate}
                  onChange={(e) => setExpectedStartDate(e.target.value)}
                  className="w-full border border-[#D9D9D9] px-4 py-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] mb-2">
                  Preferred Completion Date
                </label>
                <input
                  type="date"
                  value={preferredCompletionDate}
                  onChange={(e) => setPreferredCompletionDate(e.target.value)}
                  className="w-full border border-[#D9D9D9] px-4 py-3 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] mb-2">
                Additional Requirements
              </label>
              <textarea
                rows={4}
                value={additionalRequirements}
                onChange={(e) => setAdditionalRequirements(e.target.value)}
                placeholder="Share Vastu notes, parking requirements, architectural style preferences, etc."
                className="w-full border border-[#D9D9D9] px-4 py-3 text-sm"
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <h2 className="font-heading text-2xl font-bold text-[#171717]">
              Step 4 — Documents (Optional)
            </h2>
            <p className="text-sm text-[#686868]">
              Upload your plot sketch, floor plan, reference images, or supporting PDFs (max 5
              files, 10 MB each; PDF, JPG, PNG, or WEBP).
            </p>
            <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#D9D9D9] bg-[#F8F8F8] p-10 cursor-pointer hover:border-[#AC1A2D] transition-colors">
              <FileUp className="h-8 w-8 text-[#AC1A2D] mb-2" />
              <span className="text-sm font-semibold text-[#171717]">
                Click to select floor plans, reference images, or PDFs
              </span>
              <span className="text-xs text-[#686868] mt-1">PDF, JPG, PNG, WEBP up to 10 MB</span>
              <input
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png,.webp"
                onChange={handleFilesChange}
                className="hidden"
              />
            </label>

            {files.length > 0 && (
              <ul className="divide-y divide-[#E5E5E5] border border-[#E5E5E5]">
                {files.map((file, i) => (
                  <li key={`${file.name}-${i}`} className="flex items-center justify-between px-4 py-3 text-sm">
                    <span className="truncate">{file.name}</span>
                    <button
                      type="button"
                      onClick={() => setFiles((prev) => prev.filter((_, idx) => idx !== i))}
                      className="text-[#AC1A2D] hover:text-[#750F20]"
                      aria-label={`Remove ${file.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <h2 className="font-heading text-2xl font-bold text-[#171717]">
              Step 5 — Review & Submit
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F8F8F8] border border-[#E5E5E5] p-6 text-sm">
              <div><span className="text-[#686868]">Name:</span> <strong>{fullName}</strong></div>
              <div><span className="text-[#686868]">Mobile:</span> <strong>{mobile}</strong></div>
              <div><span className="text-[#686868]">Email:</span> <strong>{email}</strong></div>
              <div><span className="text-[#686868]">Location:</span> <strong>{location}</strong></div>
              <div><span className="text-[#686868]">Service:</span> <strong>{serviceRequired}</strong></div>
              <div><span className="text-[#686868]">Property:</span> <strong>{propertyType} ({bhk})</strong></div>
              <div><span className="text-[#686868]">Floors:</span> <strong>{floors}</strong></div>
              <div><span className="text-[#686868]">Budget:</span> <strong>{budgetInr}</strong></div>
              <div><span className="text-[#686868]">Attachments:</span> <strong>{files.length} file(s)</strong></div>
            </div>

            <label className="flex items-start gap-3 text-xs text-[#686868] cursor-pointer">
              <input
                type="checkbox"
                checked={consentAccepted}
                onChange={(e) => setConsentAccepted(e.target.checked)}
                className="mt-0.5 accent-[#AC1A2D]"
              />
              <span>
                I confirm the entered details are accurate and consent to LAVINS Constructions &
                Interiors contacting me regarding this quotation request per the Privacy Policy.
              </span>
            </label>
          </div>
        )}

        {error && (
          <div className="border border-[#AC1A2D] bg-[#AC1A2D]/5 px-4 py-3 text-sm text-[#AC1A2D]">
            {error}
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-[#E5E5E5]">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="inline-flex items-center gap-2 border border-[#D9D9D9] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" />
            Previous
          </button>

          {step < STEPS.length - 1 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 bg-[#171717] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#AC1A2D] transition-colors"
            >
              Continue
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 bg-[#AC1A2D] px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#750F20] disabled:opacity-60 transition-colors"
            >
              {submitting ? 'Submitting Enquiry...' : 'Submit Quote Request'}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
