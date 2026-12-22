import React from 'react';
import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BRAND } from '@/lib/constants';
import type { Service, SiteSettings } from '@/types';

interface FooterProps {
  settings?: SiteSettings;
  services?: Pick<Service, 'slug' | 'title'>[];
}

export function Footer({ settings, services = [] }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const email = settings?.contact?.email || BRAND.email;
  const phone = settings?.contact?.phone || '';
  const instagram = settings?.social?.instagram || BRAND.instagram;
  const facebook = settings?.social?.facebook || BRAND.facebook;
  const locations = settings?.contact?.serviceLocations?.length
    ? settings.contact.serviceLocations
    : [...BRAND.locations];

  return (
    <footer className="bg-[#0D0E0D] text-white border-t border-white/10 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <img
                src={BRAND.logoTrimmed}
                alt="LAVINS' Constructions"
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-xs sm:text-sm leading-relaxed text-white/65 max-w-sm">
              Building with Trust. Designing with Passion. Delivering with Excellence.
              Established in {settings?.stats?.establishedYear || 2015}.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/20 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85 hover:border-[#AC1A2D] hover:bg-[#AC1A2D] transition-colors"
              >
                Instagram
              </a>
              <a
                href={facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/20 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85 hover:border-[#AC1A2D] hover:bg-[#AC1A2D] transition-colors"
              >
                Facebook
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50 mb-5">
              Navigation
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-white/80">
              {[
                { label: 'Home', href: '/' },
                { label: 'About Us', href: '/about' },
                { label: 'Projects', href: '/projects' },
                { label: 'Interiors', href: '/interiors' },
                { label: '3D Experience', href: '/experience-3d' },
                { label: 'Gallery', href: '/gallery' },
                { label: 'Get a Quote', href: '/get-a-quote' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-[#AC1A2D] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50 mb-5">
              Services
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/80">
              {services.slice(0, 6).map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="hover:text-[#AC1A2D] transition-colors"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50 mb-5">
              Connect
            </h3>
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-3 text-xs sm:text-sm text-white/85 hover:text-white"
            >
              <Mail className="h-4 w-4 text-[#AC1A2D] shrink-0" />
              <span className="break-all">{email}</span>
            </a>

            {phone && (
              <a
                href={`tel:${phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 text-xs sm:text-sm text-white/85 hover:text-white"
              >
                <Phone className="h-4 w-4 text-[#AC1A2D] shrink-0" />
                <span>{phone}</span>
              </a>
            )}

            <div className="flex items-start gap-3 text-xs sm:text-sm text-white/75">
              <MapPin className="h-4 w-4 text-[#AC1A2D] shrink-0 mt-0.5" />
              <span>{locations.join(' • ')}</span>
            </div>
          </div>
        </div>

        {/* Monumental Architectural Wordmark */}
        <div className="py-6 sm:py-10 border-b border-white/10 select-none overflow-hidden">
          <div className="font-heading font-bold tracking-[-0.04em] text-white leading-[0.84] text-[20vw] sm:text-[18vw] lg:text-[185px]">
            LAVINS<span className="text-[#AC1A2D]">.</span>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>© {currentYear} LAVINS Constructions &amp; Interiors. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact Us
            </Link>
            <Link href="/admin" className="hover:text-white transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
