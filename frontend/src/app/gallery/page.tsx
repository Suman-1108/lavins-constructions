import type { Metadata } from 'next';
import { getGallerySafe } from '@/lib/api';
import { GalleryClient } from '@/components/GalleryClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    'Architectural gallery of exterior concepts, interior designs, structural construction, and land surveying across Tirunelveli, Thoothukudi, and Nagercoil.',
};

export default async function GalleryPage() {
  const items = await getGallerySafe();

  return (
    <div className="pt-20 bg-white">
      <section className="bg-[#F8F8F8] bg-blueprint-grid border-b border-[#E5E5E5] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-[1px] w-8 bg-[#AC1A2D]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#AC1A2D]">
              Visual Archive
            </span>
          </div>
          <h1 className="display-hero text-[#171717]">
            Architectural{' '}
            <span className="font-editorial italic font-medium text-[#AC1A2D]">Gallery</span>
          </h1>
          <p className="mt-4 text-base text-[#686868] max-w-2xl">
            Browse concept elevations, interior spaces, construction progress visuals, and land
            surveying operations.
          </p>
        </div>
      </section>

      <GalleryClient items={items} />
    </div>
  );
}
