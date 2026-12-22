import type { Metadata } from 'next';
import { Inter, Manrope, Space_Grotesk, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import { LenisProvider } from '@/animations/LenisProvider';
import { LoadingScreen } from '@/components/LoadingScreen';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { getServicesSafe, getSettingsSafe } from '@/lib/api';
import { BRAND } from '@/lib/constants';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'LAVINS Constructions & Interiors | Builders in Tirunelveli, Thoothukudi & Nagercoil',
    template: '%s | LAVINS Constructions & Interiors',
  },
  description:
    'Established in 2015 with 11+ years of experience and 102 houses completed. Architectural planning, residential & commercial construction, interior design, and land surveying across Tirunelveli, Thoothukudi, and Nagercoil.',
  keywords: [
    'Construction Company in Tirunelveli',
    'Builders in Tirunelveli',
    'Construction Company in Thoothukudi',
    'Builders in Nagercoil',
    'Interior Designers in Tirunelveli',
    'Residential Construction in Tamil Nadu',
    'Luxury Villa Construction',
    'Turnkey Construction Services',
    'Land Surveying Services',
    'Modular Kitchen Designers',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: BRAND.name,
    title: 'LAVINS Constructions & Interiors | Building Dreams. Creating Excellence.',
    description:
      'Complete architectural planning, construction, interiors, and land surveying across Tirunelveli, Thoothukudi, and Nagercoil since 2015.',
    images: [{ url: '/images/project-villa-concept.png', width: 1200, height: 630, alt: 'LAVINS Luxury Villa Concept' }],
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '192x192' },
    ],
    shortcut: '/favicon.ico',
    apple: '/icon.png',
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [settings, services] = await Promise.all([getSettingsSafe(), getServicesSafe()]);

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: BRAND.name,
    description: settings.seo.defaultDescription,
    url: siteUrl,
    email: settings.contact.email || BRAND.email,
    ...(settings.contact.phone ? { telephone: settings.contact.phone } : {}),
    foundingDate: String(settings.stats.establishedYear || 2015),
    areaServed: ['Tirunelveli', 'Thoothukudi', 'Nagercoil'],
    sameAs: [settings.social.instagram, settings.social.facebook].filter(Boolean),
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${inter.variable} ${cormorant.variable}`}
    >
      <body className="min-h-screen bg-white text-[#171717] antialiased selection:bg-[#AC1A2D] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <LoadingScreen />
        <LenisProvider>
          <Navbar
            phone={settings.contact.phone}
            services={services.map((s) => ({
              number: s.number,
              slug: s.slug,
              title: s.title,
            }))}
          />
          <main>{children}</main>
          <Footer
            settings={settings}
            services={services.map((s) => ({ slug: s.slug, title: s.title }))}
          />
        </LenisProvider>
      </body>
    </html>
  );
}
