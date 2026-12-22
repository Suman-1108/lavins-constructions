'use client';

import React, { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = 'Before / Structural Shell',
  afterLabel = 'After / Completed Concept',
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(52);

  return (
    <div className="relative w-full h-[360px] sm:h-[460px] overflow-hidden border border-[#E5E5E5] bg-[#171717] select-none">
      {/* After Image (Full Background) */}
      <img
        src={afterImage}
        alt={afterLabel}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Before Image (Clipped Left Portion) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeImage}
          alt={beforeLabel}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Divider Line + Handle */}
      <div
        className="absolute top-0 bottom-0 w-[2px] bg-white shadow-lg pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-10 w-10 bg-[#AC1A2D] text-white flex items-center justify-center shadow-lg border border-white">
          <MoveHorizontal className="h-4 w-4" />
        </div>
      </div>

      {/* Labels */}
      <span className="absolute top-4 left-4 bg-[#171717]/85 text-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em]">
        {beforeLabel}
      </span>
      <span className="absolute top-4 right-4 bg-[#AC1A2D]/90 text-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em]">
        {afterLabel}
      </span>

      {/* Accessible Range Input Overlay */}
      <input
        type="range"
        min={5}
        max={95}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label="Before and after comparison slider"
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
      />
    </div>
  );
}
