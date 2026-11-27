import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { SPRING, VIEWPORT_ONCE } from '../lib/motion';

// 4x4 Bayer ordered dithering threshold matrix normalized 0..1
const BAYER_4X4 = [
  [0, 8 / 16, 2 / 16, 10 / 16],
  [12 / 16, 4 / 16, 14 / 16, 6 / 16],
  [3 / 16, 11 / 16, 1 / 16, 9 / 16],
  [15 / 16, 7 / 16, 13 / 16, 5 / 16],
];

const FRAME_INTERVAL_MS = 42; // ~24 fps retro cadence — cuts CPU work by 60%+

/**
 * Renders a crisp 1-bit monochrome Bayer-dithered interactive visual
 * framed inside a minimalist retro `PROJECT.EXE` window.
 * Automatically pauses rendering when scrolled out of the viewport.
 */
export default function DitheredStudioWindow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5 });
  const smoothPointerRef = useRef({ x: 0.5, y: 0.5 });
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 240;
    const H = 168;
    canvas.width = W;
    canvas.height = H;

    const imageData = ctx.createImageData(W, H);
    const data = imageData.data;

    let rafId = 0;
    let isVisible = true;
    let lastDraw = 0;
    const start = performance.now();

    const drawFrame = (now: number) => {
      const t = reducedMotion ? 0 : (now - start) * 0.0012;

      // Smooth pointer interpolation for fluid organic motion
      smoothPointerRef.current.x += (pointerRef.current.x - smoothPointerRef.current.x) * 0.14;
      smoothPointerRef.current.y += (pointerRef.current.y - smoothPointerRef.current.y) * 0.14;

      const px = smoothPointerRef.current.x;
      const py = smoothPointerRef.current.y;

      const sparkX = W * (0.5 + (px - 0.5) * 0.08);
      const sparkY = H * (0.48 + (py - 0.5) * 0.08);

      const leftEndX = W * 0.45;
      const rightStartX = W * 0.53;
      const pulse = 0.85 + 0.15 * Math.sin(t * 2.5);

      for (let y = 0; y < H; y++) {
        const bayerRow = BAYER_4X4[y & 3];
        const dy = y - sparkY;
        const dySq = dy * dy;

        for (let x = 0; x < W; x++) {
          let lum = 0;

          if (x <= leftEndX) {
            const nx = x / leftEndX;
            const centerLine =
              H * 0.42 +
              Math.sin(nx * 3.1 + t * 0.4) * 10 -
              nx * nx * 14;
            const halfThick = 24 * (1 - nx * 0.42) + Math.sin(nx * 7.5) * 4;
            const d = Math.abs(y - centerLine) / (halfThick > 1 ? halfThick : 1);
            if (d < 1.15) {
              const shade = Math.max(0, 1 - d * d);
              const ridge = y < centerLine ? 0.25 : -0.15;
              lum = Math.max(lum, shade * (0.78 + ridge));
            }
          }

          if (x >= rightStartX) {
            const nx = (W - x) / (W - rightStartX);
            const centerLine =
              H * 0.54 +
              Math.cos(nx * 2.8 - t * 0.4) * 9 -
              nx * nx * 10;
            const halfThick = 22 * (1 - nx * 0.45) + Math.cos(nx * 8.0) * 3.5;
            const d = Math.abs(y - centerLine) / (halfThick > 1 ? halfThick : 1);
            if (d < 1.15) {
              const shade = Math.max(0, 1 - d * d);
              const ridge = y < centerLine ? 0.28 : -0.15;
              lum = Math.max(lum, shade * (0.75 + ridge));
            }
          }

          const dx = x - sparkX;
          const distSq = dx * dx + dySq;
          if (distSq < 2500) {
            const distSpark = Math.sqrt(distSq);
            const sparkGlow = Math.exp(-distSpark * 0.085) * 0.92 * pulse;
            if (sparkGlow > lum) lum = sparkGlow;
          }

          const on = lum > bayerRow[x & 3] ? 255 : 0;
          const idx = (y * W + x) * 4;
          data[idx] = on;
          data[idx + 1] = on;
          data[idx + 2] = on;
          data[idx + 3] = 255;
        }
      }

      ctx.putImageData(imageData, 0, 0);
    };

    const tick = (now: number) => {
      if (!isVisible || reducedMotion) return;
      if (now - lastDraw >= FRAME_INTERVAL_MS) {
        lastDraw = now;
        drawFrame(now);
      }
      rafId = requestAnimationFrame(tick);
    };

    // Draw initial frame immediately
    drawFrame(start);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        isVisible = visible;
        if (visible && !reducedMotion) {
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(tick);
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(container);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    };
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointerRef.current = { x: 0.5, y: 0.5 };
      }}
      className="relative overflow-hidden rounded-2xl border border-white/15 bg-black p-4 sm:p-6 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
    >
      {/* Dithered monochrome pixel artwork */}
      <div className="relative aspect-[10/7] w-full overflow-hidden rounded-lg bg-black">
        <canvas
          ref={canvasRef}
          className="h-full w-full object-cover"
          style={{ imageRendering: 'pixelated' }}
          aria-label="Monochrome dithered creative spark illustration"
        />

        {/* Centered PROJECT.EXE crisp wireframe overlay */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={SPRING.surface}
            className="w-[62%] max-w-[260px] aspect-[4/3] border border-white/85 bg-black/15 backdrop-blur-[1px] flex flex-col justify-between shadow-[0_0_30px_rgba(0,0,0,0.75)]"
          >
            {/* Title bar */}
            <div className="flex items-center justify-between border-b border-white/80 bg-black/75 px-2.5 py-1 font-mono text-[9px] sm:text-[10px] tracking-[0.2em] text-white">
              <span>PROJECT.EXE</span>
              <div className="flex items-center gap-1">
                <span className="inline-flex h-3 w-3 items-center justify-center border border-white/75 text-[7px] leading-none">
                  _
                </span>
                <span className="inline-flex h-3 w-3 items-center justify-center border border-white/75 text-[7px] leading-none">
                  □
                </span>
                <span className="inline-flex h-3 w-3 items-center justify-center border border-white/75 text-[7px] leading-none">
                  ×
                </span>
              </div>
            </div>

            {/* Subtle footer coordinates inside window */}
            <div className="flex items-center justify-between px-2.5 py-1.5 font-mono text-[8px] tracking-[0.18em] text-white/70 bg-black/55 border-t border-white/30">
              <span>CRAFT // INTENT</span>
              <span>1-BIT MODE</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
