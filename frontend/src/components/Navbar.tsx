'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { BRAND } from '@/lib/constants';
import type { Service } from '@/types';

interface NavbarProps {
  phone?: string;
  services?: Pick<Service, 'number' | 'slug' | 'title'>[];
}

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services', hasDropdown: true },
  { label: 'Projects', href: '/projects' },
  { label: 'Interiors', href: '/interiors' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export function Navbar({ services = [] }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setServicesOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md transition-shadow duration-200 text-[#171717] ${
        scrolled ? 'border-b border-[#E5E5E5] shadow-sm' : ''
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Left: Original Trimmed LAVINS Logo */}
        <Link
          href="/"
          className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#AC1A2D]"
          aria-label="LAVINS Constructions & Interiors Home"
        >
          <img
            src={BRAND.logoTrimmed}
            alt="LAVINS' Constructions"
            className="h-11 sm:h-12 w-auto object-contain rounded"
          />
        </Link>

        {/* Centre: Pill Active Navigation */}
        <div className="hidden lg:flex items-center gap-2 xl:gap-3">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            if (item.hasDropdown) {
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ${
                        active
                          ? 'bg-[#AC1A2D] text-white font-semibold'
                          : 'text-[#171717] hover:bg-[#F4F4F4]'
                      }`}
                    >
                      <span>{item.label}</span>
                    </Link>
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-label="Toggle Services Menu"
                      onClick={() => setServicesOpen((prev) => !prev)}
                      className="p-1 text-[#686868] hover:text-[#171717] focus:outline-none"
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          servicesOpen ? 'rotate-180 text-[#AC1A2D]' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {servicesOpen && (
                    <div className="absolute left-1/2 top-full -translate-x-1/2 pt-3 w-[420px]">
                      <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-xl p-5 grid grid-cols-1 gap-1.5">
                        <div className="flex items-center justify-between pb-2 mb-1 border-b border-[#E5E5E5]">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#686868]">
                            Architectural &amp; Construction Services
                          </span>
                          <Link
                            href="/services"
                            className="text-[11px] font-semibold text-[#AC1A2D] hover:underline"
                          >
                            View All
                          </Link>
                        </div>
                        {services.map((svc) => (
                          <Link
                            key={svc.slug}
                            href={`/services/${svc.slug}`}
                            className="flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm text-[#171717] hover:bg-[#F8F8F8] hover:text-[#AC1A2D] transition-colors"
                          >
                            <span className="text-[11px] font-bold text-[#AC1A2D] tabular-nums">
                              {svc.number}
                            </span>
                            <span className="font-medium">{svc.title}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ${
                  active
                    ? 'bg-[#AC1A2D] text-white font-semibold'
                    : 'text-[#171717] hover:bg-[#F4F4F4]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Right: Dark Charcoal Rounded Pill "Get a Quote →" */}
        <div className="flex items-center gap-3">
          <Link
            href="/get-a-quote"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-[13px] font-medium text-white hover:bg-[#AC1A2D] transition-colors"
          >
            <span>Get a Quote</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden items-center justify-center rounded-full p-2.5 border border-[#E5E5E5] bg-white text-[#171717]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Fullscreen Mobile Navigation */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-20 bottom-0 z-40 bg-white border-t border-[#E5E5E5] overflow-y-auto px-6 py-8 lg:hidden text-[#171717]">
          <div className="flex flex-col gap-2">
            {[...NAV_LINKS, { label: 'Gallery', href: '/gallery' }].map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between border-b border-[#E5E5E5] py-4 text-lg font-semibold ${
                    active ? 'text-[#AC1A2D]' : 'text-[#171717]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-4 w-4 text-[#AC1A2D]" />
                </Link>
              );
            })}
          </div>
          <div className="mt-8">
            <Link
              href="/get-a-quote"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#171717] px-6 py-4 text-sm font-semibold text-white hover:bg-[#AC1A2D]"
            >
              Get a Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
