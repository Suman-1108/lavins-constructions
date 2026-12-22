import type { Metadata } from 'next';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { getSettingsSafe } from '@/lib/api';
import { BRAND } from '@/lib/constants';
import { ContactFormClient } from '@/components/ContactFormClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Connect with LAVINS Constructions & Interiors for architectural planning, residential & commercial construction, and interior design across Tirunelveli, Thoothukudi, and Nagercoil.',
};

export default async function ContactPage() {
  const settings = await getSettingsSafe();
  const email = settings.contact.email || BRAND.email;
  const instagram = settings.social.instagram || BRAND.instagram;
  const facebook = settings.social.facebook || BRAND.facebook;
  const locations = settings.contact.serviceLocations?.length
    ? settings.contact.serviceLocations
    : [...BRAND.locations];

  return (
    <div className="pt-20 bg-white">
      <section className="bg-[#F8F8F8] bg-blueprint-grid border-b border-[#E5E5E5] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-[1px] w-8 bg-[#AC1A2D]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#AC1A2D]">
              Connect With Us
            </span>
          </div>
          <h1 className="display-hero text-[#171717] max-w-4xl">
            Let&apos;s Build Something{' '}
            <span className="font-editorial italic font-medium text-[#AC1A2D]">
              Extraordinary.
            </span>
          </h1>
          <p className="mt-4 text-base text-[#686868] max-w-2xl">
            Reach out to discuss your upcoming construction, architectural planning, land
            surveying, or interior design project.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Verified Contact Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="border border-[#E5E5E5] bg-[#F8F8F8] p-8 space-y-6">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#AC1A2D]">
                  Direct Email
                </span>
                <a
                  href={`mailto:${email}`}
                  className="mt-2 flex items-center gap-3 text-lg font-bold text-[#171717] hover:text-[#AC1A2D]"
                >
                  <Mail className="h-5 w-5 text-[#AC1A2D]" />
                  <span>{email}</span>
                </a>
              </div>

              <div className="pt-5 border-t border-[#E5E5E5]">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#AC1A2D]">
                  Service Locations
                </span>
                <div className="mt-2 flex items-start gap-3 text-sm text-[#171717] font-medium">
                  <MapPin className="h-5 w-5 text-[#AC1A2D] shrink-0 mt-0.5" />
                  <span>{locations.join(' • ')}</span>
                </div>
              </div>

              {/* Phone & WhatsApp rendered only when supplied via backend env/Settings */}
              {(settings.contact.phone || settings.contact.whatsapp) && (
                <div className="pt-5 border-t border-[#E5E5E5] space-y-3">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#AC1A2D]">
                    Phone & Messaging
                  </span>
                  <div className="flex flex-wrap gap-3">
                    {settings.contact.phone && (
                      <a
                        href={`tel:${settings.contact.phone.replace(/\s+/g, '')}`}
                        className="inline-flex items-center gap-2 bg-[#171717] text-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#AC1A2D]"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        Call {settings.contact.phone}
                      </a>
                    )}
                    {(settings.contact.whatsapp || settings.contact.phone) && (
                      <a
                        href={`https://wa.me/${(() => {
                          const digits = (settings.contact.whatsapp || settings.contact.phone).replace(/[^0-9]/g, '');
                          return digits.length === 10 ? `91${digits}` : digits;
                        })()}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-[#171717] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#171717] hover:text-white"
                      >
                        WhatsApp
                      </a>
                    )}
                  </div>
                </div>
              )}

              {settings.contact.businessHours && (
                <div className="pt-5 border-t border-[#E5E5E5]">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#AC1A2D]">
                    Business Hours
                  </span>
                  <div className="mt-2 flex items-center gap-3 text-sm text-[#686868]">
                    <Clock className="h-4 w-4 text-[#AC1A2D]" />
                    <span>{settings.contact.businessHours}</span>
                  </div>
                </div>
              )}

              {settings.contact.address && (
                <div className="pt-5 border-t border-[#E5E5E5]">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#AC1A2D]">
                    Office Address
                  </span>
                  <p className="mt-2 text-sm text-[#686868]">{settings.contact.address}</p>
                </div>
              )}

              <div className="pt-5 border-t border-[#E5E5E5]">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#AC1A2D]">
                  Social Channels
                </span>
                <div className="mt-3 flex gap-3">
                  <a
                    href={instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[#D9D9D9] bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] hover:border-[#AC1A2D] hover:text-[#AC1A2D]"
                  >
                    Instagram
                  </a>
                  <a
                    href={facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[#D9D9D9] bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] hover:border-[#AC1A2D] hover:text-[#AC1A2D]"
                  >
                    Facebook
                  </a>
                </div>
              </div>
            </div>

            {settings.contact.googleMapsEmbedUrl && (
              <div className="border border-[#E5E5E5] h-64 overflow-hidden">
                <iframe
                  src={settings.contact.googleMapsEmbedUrl}
                  title="LAVINS Location Map"
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
            )}
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <ContactFormClient />
          </div>
        </div>
      </section>
    </div>
  );
}
