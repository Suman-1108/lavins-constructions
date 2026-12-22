'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { Moon, Sun } from 'lucide-react';
import { useInView, useIsMobile, useWebGLSupport } from '@/hooks/useViewport3D';

const ProjectModelCanvas = dynamic(
  () => import('./ProjectModelCanvas').then((m) => m.ProjectModelCanvas),
  { ssr: false }
);

export function ProjectModelViewer({ modelUrl }: { modelUrl: string }) {
  const [nightMode, setNightMode] = useState(false);
  const { ref, inView } = useInView(0.05);
  const isMobile = useIsMobile();
  const webglSupported = useWebGLSupport();

  if (!modelUrl || !webglSupported) return null;

  return (
    <div ref={ref} className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#AC1A2D]">
            Interactive 3D Visualization
          </span>
          <h2 className="font-heading text-2xl font-bold text-[#171717] mt-1">
            3D Architectural Model Viewer
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setNightMode((v) => !v)}
          className="inline-flex items-center gap-2 border border-[#D9D9D9] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#171717] hover:border-[#AC1A2D]"
        >
          {nightMode ? <Sun className="h-4 w-4 text-[#AC1A2D]" /> : <Moon className="h-4 w-4" />}
          {nightMode ? 'Daylight Mode' : 'Evening Mode'}
        </button>
      </div>

      <div className="h-[420px] sm:h-[500px] border border-[#E5E5E5] bg-[#F8F8F8]">
        <ProjectModelCanvas
          modelUrl={modelUrl}
          nightMode={nightMode}
          paused={!inView}
          isMobile={isMobile}
        />
      </div>
    </div>
  );
}
