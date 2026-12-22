'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BRAND } from '@/lib/constants';
import { usePrefersReducedMotion } from '@/hooks/useViewport3D';

const PRELOAD_ASSETS = [
  BRAND.logoTrimmed,
  '/images/project-villa-concept.png',
  '/images/service-interiors.png',
];

export function LoadingScreen() {
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Show once per browser session on initial load
    if (typeof window === 'undefined') return;
    if (reducedMotion || sessionStorage.getItem('lavins_intro_shown') === '1') {
      return;
    }

    setVisible(true);
    let loadedCount = 0;
    const total = PRELOAD_ASSETS.length;
    const startTime = Date.now();

    const bump = () => {
      loadedCount += 1;
      const assetPct = Math.round((loadedCount / total) * 85);
      setProgress((prev) => Math.max(prev, assetPct));
    };

    PRELOAD_ASSETS.forEach((src) => {
      const img = new window.Image();
      img.onload = bump;
      img.onerror = bump;
      img.src = src;
    });

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      setProgress((prev) => {
        const floor = Math.min(98, Math.round((elapsed / 2000) * 98));
        const next = Math.max(prev, floor);
        if (elapsed >= 1900 && loadedCount >= total) {
          return 100;
        }
        return next;
      });
    }, 60);

    const maxTimeout = setTimeout(() => {
      setProgress(100);
      setTimeout(() => {
        sessionStorage.setItem('lavins_intro_shown', '1');
        setVisible(false);
      }, 320);
    }, 2350);

    return () => {
      clearInterval(interval);
      clearTimeout(maxTimeout);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (progress === 100 && visible) {
      const t = setTimeout(() => {
        sessionStorage.setItem('lavins_intro_shown', '1');
        setVisible(false);
      }, 320);
      return () => clearTimeout(t);
    }
  }, [progress, visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white px-6"
          aria-label="Loading LAVINS Constructions & Interiors"
        >
          {/* Architectural Blueprint Drawing */}
          <div className="relative flex flex-col items-center">
            <svg
              viewBox="0 0 340 150"
              className="w-72 sm:w-80 h-32 mb-6"
              fill="none"
              aria-hidden="true"
            >
              {/* Ground Datum Line */}
              <motion.line
                x1="12"
                y1="136"
                x2="328"
                y2="136"
                stroke="#AC1A2D"
                strokeWidth="1.2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, ease: 'easeInOut' }}
              />
              {/* Main Villa Outline */}
              <motion.path
                d="M 48 136 L 48 64 L 185 64 L 185 36 L 292 36 L 292 136"
                stroke="#AC1A2D"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, delay: 0.15, ease: 'easeInOut' }}
              />
              {/* Cantilevered Slab & Balcony */}
              <motion.path
                d="M 38 92 L 298 92 M 136 64 L 136 136 M 220 36 L 220 136"
                stroke="#AC1A2D"
                strokeWidth="1"
                strokeDasharray="4 3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.0, delay: 0.35, ease: 'easeInOut' }}
              />
              {/* Architectural Dimension Ticks */}
              <motion.path
                d="M 48 20 L 292 20 M 48 15 L 48 25 M 292 15 L 292 25"
                stroke="#D9D9D9"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              />
            </svg>

            {/* Original Unmodified Brand Logo Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.65 }}
              className="mb-8"
            >
              <img
                src={BRAND.logoTrimmed}
                alt="LAVINS Constructions"
                className="h-20 w-auto object-contain shadow-sm"
              />
            </motion.div>

            {/* Progress Percentage Bar */}
            <div className="w-60">
              <div className="flex items-center justify-between text-[11px] font-medium tracking-[0.2em] uppercase text-[#686868] mb-2">
                <span>Initializing Architecture</span>
                <span className="text-[#AC1A2D] font-semibold tabular-nums">{progress}%</span>
              </div>
              <div className="h-[2px] w-full bg-[#E5E5E5] overflow-hidden">
                <div
                  className="h-full bg-[#AC1A2D] transition-all duration-150"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
