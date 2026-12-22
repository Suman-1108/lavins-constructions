'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Building2, Compass, Layers, Ruler } from 'lucide-react';
import { useIsMobile, usePrefersReducedMotion } from '@/hooks/useViewport3D';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 197;

function frameUrl(index: number) {
  const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(index)));
  return `/lanvins-frames-webp/frame-${String(clamped).padStart(3, '0')}.webp`;
}

const HERO_STAGES = [
  {
    id: 'stage-1',
    badge: '01 / 06 • LAND SURVEYING & PLANNING',
    line1: 'Every Great',
    line2: 'Structure Begins',
    italic: 'With Precision',
    description:
      'Boundary demarcation, topographical levels, and architectural blueprints tailored to your plot across Tirunelveli, Thoothukudi & Nagercoil.',
    ctaLabel: 'Get a Free Consultation',
    ctaHref: '/get-a-quote',
    frameIdx: 0,
    pillarIdx: 0,
    maxFrame: 25,
  },
  {
    id: 'stage-2',
    badge: '02 / 06 • EXCAVATION & FOUNDATION',
    line1: 'Engineered',
    line2: 'Foundations Built',
    italic: 'For Generations',
    description:
      'Isolated RCC footings, steel reinforcement cages, and concrete pours supervised under strict structural tolerances.',
    ctaLabel: 'Explore Foundation Standards',
    ctaHref: '/services/residential-building-construction',
    frameIdx: 32,
    pillarIdx: 3,
    maxFrame: 55,
  },
  {
    id: 'stage-3',
    badge: '03 / 06 • STRUCTURAL FRAMING',
    line1: 'Disciplined',
    line2: 'Execution at',
    italic: 'Every Milestone',
    description:
      'Columns, cantilevered slabs, and upper-storey masonry rising steadily with transparent stage verification.',
    ctaLabel: 'See Our Work Process',
    ctaHref: '/services/turnkey-construction-solutions',
    frameIdx: 65,
    pillarIdx: 1,
    maxFrame: 105,
  },
  {
    id: 'stage-4',
    badge: '04 / 06 • EXTERIOR & LANDSCAPING',
    line1: 'Transforming',
    line2: 'Your Vision into',
    italic: 'Living Spaces',
    description:
      'Crisp white facades, natural teak wall panels, glass balconies, and landscaped gardens crafted to endure.',
    ctaLabel: 'Explore Luxury Villas',
    ctaHref: '/projects',
    frameIdx: 128,
    pillarIdx: 1,
    maxFrame: 148,
  },
  {
    id: 'stage-5',
    badge: '05 / 06 • ARCHITECTURAL ENTRANCE',
    line1: 'Crafted Details',
    line2: 'Designed To',
    italic: 'Welcome Home',
    description:
      'Custom pivot timber doors, natural stone cladding, and warm recessed soffits bridging exterior grace and interior calm.',
    ctaLabel: 'Explore Projects',
    ctaHref: '/projects',
    frameIdx: 162,
    pillarIdx: 2,
    maxFrame: 178,
  },
  {
    id: 'stage-6',
    badge: '06 / 06 • BESPOKE INTERIORS & HANDOVER',
    line1: 'Interiors That',
    line2: 'Reflect Your',
    italic: 'Everyday Life',
    description:
      'Marble flooring, walnut modular kitchens, and recessed linear lighting—handed over ready to move in since 2015.',
    ctaLabel: 'Launch Interior Studio',
    ctaHref: '/interiors',
    frameIdx: 196,
    pillarIdx: 2,
    maxFrame: 196,
  },
] as const;

const KEY_FRAMES = HERO_STAGES.map((s) => s.frameIdx);

const HERO_PILLARS = [
  {
    label: 'Architectural Planning',
    stageIdx: 0,
    icon: Compass,
  },
  {
    label: 'Building Construction',
    stageIdx: 3,
    icon: Building2,
  },
  {
    label: 'Interior Execution',
    stageIdx: 5,
    icon: Layers,
  },
  {
    label: 'Land Surveying',
    stageIdx: 1,
    icon: Ruler,
  },
];

function stageIndexForFrame(frame: number) {
  const idx = HERO_STAGES.findIndex((s) => frame <= s.maxFrame);
  return idx === -1 ? HERO_STAGES.length - 1 : idx;
}

export function HeroSection() {
  const pinWrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const currentFrameRef = useRef(0);
  const inFlightRef = useRef<Map<number, Promise<void>>>(new Map());
  const [stageIdx, setStageIdx] = useState(0);

  const isMobile = useIsMobile();
  const reducedMotion = usePrefersReducedMotion();

  const drawFrame = useCallback((frameIdx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(frameIdx)));
    let img = imagesRef.current[clamped];

    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const prev = imagesRef.current[clamped - offset];
        if (prev && prev.complete && prev.naturalWidth > 0) {
          img = prev;
          break;
        }
        const next = imagesRef.current[clamped + offset];
        if (next && next.complete && next.naturalWidth > 0) {
          img = next;
          break;
        }
      }
    }
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const rect = canvas.getBoundingClientRect();
    const targetW = Math.max(1, Math.round(rect.width * dpr));
    const targetH = Math.max(1, Math.round(rect.height * dpr));

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const srcW = img.naturalWidth;
    const srcH = img.naturalHeight;
    const imgRatio = srcW / srcH;
    const canvasRatio = targetW / targetH;

    let drawW = targetW;
    let drawH = targetH;
    let dx = 0;
    let dy = 0;

    if (canvasRatio > imgRatio) {
      drawW = targetW;
      drawH = targetW / imgRatio;
      dy = (targetH - drawH) / 2;
    } else {
      drawH = targetH;
      drawW = targetH * imgRatio;
      dx = (targetW - drawW) / 2;
    }

    ctx.drawImage(img, 0, 0, srcW, srcH, dx, dy, drawW, drawH);
  }, []);

  const loadFrame = useCallback(
    (idx: number, isCancelled?: () => boolean): Promise<void> => {
      const existing = imagesRef.current[idx];
      if (existing && existing.complete && existing.naturalWidth > 0) {
        return Promise.resolve();
      }
      const pending = inFlightRef.current.get(idx);
      if (pending) return pending;

      const promise = new Promise<void>((resolve) => {
        let attempt = 0;
        const maxRetries = 2;

        const tryLoad = () => {
          if (isCancelled?.()) {
            inFlightRef.current.delete(idx);
            resolve();
            return;
          }
          const img = new window.Image();
          img.decoding = 'async';
          img.onload = () => {
            imagesRef.current[idx] = img;
            inFlightRef.current.delete(idx);
            if (Math.abs(idx - currentFrameRef.current) <= 2) {
              drawFrame(currentFrameRef.current);
            }
            resolve();
          };
          img.onerror = () => {
            if (attempt < maxRetries && !isCancelled?.()) {
              attempt += 1;
              setTimeout(tryLoad, 280 * attempt);
            } else {
              inFlightRef.current.delete(idx);
              resolve();
            }
          };
          img.src = frameUrl(idx);
        };

        tryLoad();
      });

      inFlightRef.current.set(idx, promise);
      return promise;
    },
    [drawFrame]
  );

  useEffect(() => {
    let cancelled = false;
    const isCancelled = () => cancelled;
    const remaining: number[] = [];
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      if (!KEY_FRAMES.includes(i as never)) remaining.push(i);
    }

    const waitForDocumentReady = () =>
      new Promise<void>((resolve) => {
        if (document.readyState === 'complete') {
          setTimeout(resolve, 200);
          return;
        }
        let settled = false;
        const finish = () => {
          if (settled) return;
          settled = true;
          window.removeEventListener('load', finish);
          setTimeout(resolve, 250);
        };
        window.addEventListener('load', finish, { once: true });
        setTimeout(finish, 1400);
      });

    (async () => {
      // Load initial hero poster frame first so first paint is immediate
      await loadFrame(KEY_FRAMES[0], isCancelled);
      if (cancelled) return;
      drawFrame(currentFrameRef.current);

      // Load the remaining 5 key stage frames in small pairs to avoid socket saturation
      for (let i = 1; i < KEY_FRAMES.length; i += 2) {
        if (cancelled) break;
        await Promise.all(
          KEY_FRAMES.slice(i, i + 2).map((frame) => loadFrame(frame, isCancelled))
        );
      }

      // On desktop with motion enabled, wait until critical assets settle, then stream the rest gently
      if (cancelled || isMobile || reducedMotion) return;
      await waitForDocumentReady();

      const batchSize = 3;
      for (let i = 0; i < remaining.length; i += batchSize) {
        if (cancelled) break;
        await Promise.all(
          remaining.slice(i, i + batchSize).map((frame) => loadFrame(frame, isCancelled))
        );
      }
    })();

    const onResize = () => drawFrame(currentFrameRef.current);
    window.addEventListener('resize', onResize);

    return () => {
      cancelled = true;
      window.removeEventListener('resize', onResize);
    };
  }, [drawFrame, isMobile, loadFrame, reducedMotion]);

  useEffect(() => {
    if (isMobile || reducedMotion || !pinWrapperRef.current) return;

    const ctx = gsap.context(() => {
      const state = { frame: 0 };
      gsap.to(state, {
        frame: TOTAL_FRAMES - 1,
        ease: 'none',
        scrollTrigger: {
          trigger: pinWrapperRef.current,
          start: 'top top',
          end: '+=2800',
          pin: true,
          scrub: 0.4,
          anticipatePin: 1,
          onUpdate: () => {
            currentFrameRef.current = state.frame;
            drawFrame(state.frame);
            const nextStage = stageIndexForFrame(state.frame);
            setStageIdx((prev) => (prev === nextStage ? prev : nextStage));
          },
        },
      });
    }, pinWrapperRef);

    return () => ctx.revert();
  }, [drawFrame, isMobile, reducedMotion]);

  const previewStage = (targetStageIdx: number) => {
    setStageIdx(targetStageIdx);
    const targetFrame = HERO_STAGES[targetStageIdx].frameIdx;
    void loadFrame(targetFrame);
    if (reducedMotion) {
      currentFrameRef.current = targetFrame;
      drawFrame(targetFrame);
      return;
    }

    const animState = { frame: currentFrameRef.current };
    gsap.to(animState, {
      frame: targetFrame,
      duration: 0.8,
      ease: 'power2.out',
      onUpdate: () => {
        currentFrameRef.current = animState.frame;
        drawFrame(animState.frame);
      },
    });
  };

  const activeStage = HERO_STAGES[stageIdx];

  return (
    <section className="bg-white">
      <div ref={pinWrapperRef} className="w-full bg-white pt-20">
        {/* Full-Bleed Edge-to-Edge Hero Canvas */}
        <div className="relative h-[540px] sm:h-[620px] lg:h-[calc(100vh-80px)] min-h-[560px] w-full overflow-hidden bg-[#141513]">
          <img
            src={frameUrl(0)}
            alt={`${activeStage.badge} — LAVINS Constructions`}
            decoding="async"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full block"
            aria-label="Architectural construction sequence"
          />

          {/* Clean Left-Side Scrim so right side architecture shines */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F1114]/82 via-[#0F1114]/35 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/45 to-transparent pointer-events-none" />

          {/* Left-Aligned Dynamic Stage Typography */}
          <div className="relative z-10 mx-auto max-w-[1440px] h-full flex flex-col justify-between px-5 sm:px-8 lg:px-12 py-10 lg:py-12">
            <div className="max-w-xl my-auto pb-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-4"
                >
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/20 px-3.5 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#AC1A2D]" />
                    <span>{activeStage.badge}</span>
                  </div>

                  <h1 className="font-heading text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.06] tracking-[-0.03em] text-white">
                    {activeStage.line1}
                    <br />
                    {activeStage.line2}
                    <br />
                    <span className="inline-block relative font-editorial italic font-semibold text-[1.08em] tracking-normal">
                      {activeStage.italic}
                      <svg
                        viewBox="0 0 260 18"
                        className="absolute -bottom-2 left-0 w-full h-3.5 text-[#AC1A2D]"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M 4 13 Q 130 2 256 10"
                          stroke="currentColor"
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </h1>

                  <p className="text-sm sm:text-[15px] text-white/85 leading-relaxed max-w-md pt-1">
                    {activeStage.description}
                  </p>

                  <div className="pt-2">
                    <Link
                      href={activeStage.ctaHref}
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#AC1A2D] px-6 py-3.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#750F20] transition-colors shadow-lg"
                    >
                      <span>{activeStage.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Floating White Service Dock Bar */}
            <div className="hidden sm:flex items-center justify-between gap-4 rounded-full bg-white px-5 py-2.5 shadow-2xl border border-[#E5E5E5]">
              <div className="flex items-center justify-between flex-1 divide-x divide-[#E5E5E5]">
                {HERO_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  const isActive = activeStage.pillarIdx === HERO_PILLARS.indexOf(pillar);
                  return (
                    <button
                      key={pillar.label}
                      type="button"
                      onClick={() => previewStage(pillar.stageIdx)}
                      className={`flex items-center gap-2.5 px-4 py-1 text-left transition-colors flex-1 justify-center ${
                        isActive ? 'text-[#AC1A2D]' : 'text-[#171717] hover:text-[#AC1A2D]'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0 text-[#AC1A2D]" />
                      <span className="text-xs font-semibold whitespace-nowrap">
                        {pillar.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <Link
                href="/services"
                aria-label="Explore all services"
                className="h-9 w-9 shrink-0 rounded-full bg-[#171717] text-white flex items-center justify-center hover:bg-[#AC1A2D] transition-colors"
              >
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
