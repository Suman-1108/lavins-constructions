'use client';

import React, { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import type { GalleryItem } from '@/types';
import { resolveMediaUrl } from '@/lib/api';

const GALLERY_CATEGORIES = ['All', 'Exterior', 'Interiors', 'Construction', '3D Concepts', 'Surveying'];

export function GalleryClient({ items }: { items: GalleryItem[] }) {
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const filtered = useMemo(() => {
    if (category === 'All') return items;
    return items.filter((item) => item.category === category);
  }, [items, category]);

  return (
    <section className="py-14 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-10">
        <div className="flex flex-wrap gap-2">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] border transition-colors ${
                category === cat
                  ? 'bg-[#AC1A2D] border-[#AC1A2D] text-white'
                  : 'bg-white border-[#E5E5E5] text-[#171717] hover:border-[#171717]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, idx) => (
            <button
              key={`${item.title}-${idx}`}
              type="button"
              onClick={() => setSelected(item)}
              className="group text-left border border-[#E5E5E5] bg-white overflow-hidden hover:border-[#171717] transition-colors"
            >
              <div className="relative h-72 overflow-hidden bg-[#F8F8F8]">
                <img
                  src={resolveMediaUrl(item.imageUrl)}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 bg-[#171717]/90 text-white px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]">
                  {item.category}
                </span>
                {item.isConceptDesign && (
                  <span className="absolute top-3 right-3 bg-white/95 text-[#AC1A2D] border border-[#AC1A2D] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]">
                    Concept Design
                  </span>
                )}
              </div>
              <div className="p-5 space-y-1.5">
                <h2 className="font-heading text-base font-bold text-[#171717] group-hover:text-[#AC1A2D]">
                  {item.title}
                </h2>
                <p className="text-xs text-[#686868] line-clamp-2">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#171717]/90 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white border border-[#E5E5E5] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-10 bg-white border border-[#E5E5E5] p-2 text-[#171717] hover:text-[#AC1A2D]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={resolveMediaUrl(selected.imageUrl)}
              alt={selected.title}
              className="w-full max-h-[70vh] object-contain bg-[#171717]"
            />
            <div className="p-6 space-y-1">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#AC1A2D]">
                {selected.category} • {selected.location}
              </span>
              <h3 className="font-heading text-xl font-bold text-[#171717]">{selected.title}</h3>
              {selected.caption && <p className="text-sm text-[#686868]">{selected.caption}</p>}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
