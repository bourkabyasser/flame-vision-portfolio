import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownLeft, ChevronRight, Mail } from 'lucide-react';
import {
  InstagramIcon,
  YouTubeIcon,
  INSTAGRAM_URL,
  YOUTUBE_URL,
} from '../icons/SocialIcons';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import {
  DURATION,
  EASE,
  SPRING,
  VIEWPORT_ONCE,
  sectionHeaderReveal,
} from '../../lib/motion';

const FOLDER_PATH_NORM =
  'M 0.05 0 L 0.36 0 C 0.43 0, 0.45 0.14, 0.52 0.14 L 0.95 0.14 Q 1 0.14, 1 0.22 L 1 0.91 Q 1 1, 0.95 1 L 0.05 1 Q 0 1, 0 0.91 L 0 0.09 Q 0 0, 0.05 0 Z';

const FOLDER_PATH_SVG =
  'M 50 1 L 360 1 C 430 1, 450 78.4, 520 78.4 L 950 78.4 Q 999 78.4, 999 123.2 L 999 509.6 Q 999 559, 950 559 L 50 559 Q 1 559, 1 509.6 L 1 50.4 Q 1 1, 50 1 Z';

export default function ContactFolderCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end end'],
  });

  // Subtle GPU-only vertical portal shift as folder scrolls into view
  const portalY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [36, 0]);
  const portalScale = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1, 1] : [0.94, 1]);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative overflow-hidden bg-black px-4 py-16 sm:px-6 sm:py-24 md:px-12 md:py-28 lg:px-24 lg:pl-28"
    >
      {/* Hidden SVG clipPath definition for the notched folder card */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <clipPath id="fv-folder-clip" clipPathUnits="objectBoundingBox">
            <path d={FOLDER_PATH_NORM} />
          </clipPath>
        </defs>
      </svg>

      {/* ── Volumetric Fiery Orange Light Beam Backdrop (GPU gradients, zero heavy blur) ── */}
      <motion.div
        style={{ y: portalY, scale: portalScale }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden will-change-transform"
        aria-hidden="true"
      >
        <div
          className="h-[640px] w-[580px] opacity-70"
          style={{
            background:
              'radial-gradient(ellipse 46% 52% at 50% 42%, rgba(255,145,60,0.45) 0%, rgba(255,80,0,0.28) 38%, transparent 72%)',
          }}
        />
        <div
          className="absolute top-12 h-[340px] w-[260px] sm:w-[340px] opacity-85"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,90,0,0) 0%, rgba(255,90,0,0.52) 55%, rgba(255,215,150,0.88) 100%)',
            boxShadow: '0 0 80px rgba(255, 90, 0, 0.42)',
          }}
        />
      </motion.div>

      {/* ── Top hairline rule + corner arrow ── */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        variants={sectionHeaderReveal}
        className="relative z-10 mx-auto mb-12 flex max-w-5xl items-center justify-between border-b border-white/15 pb-4"
      >
        <div className="flex items-center gap-3">
          <img
            src="/logo.jpg"
            alt="Flame Vision emblem"
            className="h-6 w-6 rounded-full object-cover border border-white/20"
          />
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-neutral-300">
            05 // Initiate Project
          </span>
        </div>
        <ArrowDownLeft className="h-4 w-4 text-neutral-400" aria-hidden="true" />
      </motion.div>

      {/* ── Glassmorphic Notched Folder Card ── */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.985 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: DURATION.slow, ease: EASE.apple }}
        className="relative z-10 mx-auto max-w-4xl"
      >
        {/* Clipped Frosted Glass Interior */}
        <div
          className="relative w-full px-7 pt-20 pb-10 sm:px-14 sm:pt-24 sm:pb-12 backdrop-blur-md"
          style={{
            clipPath: 'url(#fv-folder-clip)',
            background:
              'linear-gradient(180deg, rgba(16,10,8,0.62) 0%, rgba(8,5,4,0.82) 100%)',
          }}
        >
          {/* Warm radial glow bleeding through frosted glass */}
          <div
            className="pointer-events-none absolute -top-20 left-1/2 h-72 w-[460px] -translate-x-1/2 rounded-full opacity-55"
            style={{
              background:
                'radial-gradient(circle, rgba(255,165,85,0.65) 0%, rgba(255,80,0,0.28) 45%, transparent 74%)',
            }}
          />

          <div className="relative z-10">
            <span className="mb-3 inline-block font-mono text-[11px] uppercase tracking-[0.26em] text-orange-300/80">
              Folder // Inquiry
            </span>

            <h2 className="max-w-2xl text-[1.65rem] sm:text-5xl md:text-[54px] font-black uppercase leading-[1.05] tracking-tight text-white">
              Want Us To Build Your Next Digital Experience?
            </h2>

            <p className="mt-4 max-w-xl text-sm sm:text-base text-neutral-300 leading-relaxed">
              From conversion-focused UI/UX systems to custom React applications and
              cinematic motion graphics — let&apos;s bring your vision to life.
            </p>

            {/* Bottom Action Bar + Micro Metadata inside folder */}
            <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between border-t border-white/10 pt-7">
              <div className="flex flex-wrap items-center gap-3">
                <motion.a
                  href="mailto:contact@flamevision.com"
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.965 }}
                  transition={SPRING.snappy}
                  className="fv-glass-pill group inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Let&apos;s Contact</span>
                  <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </motion.a>

                <motion.a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING.snappy}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-3 text-xs font-mono uppercase tracking-wider text-neutral-200 backdrop-blur-md transition-colors duration-200 hover:border-orange-400/50 hover:text-white"
                >
                  <InstagramIcon size={14} />
                  <span>Instagram</span>
                </motion.a>

                <motion.a
                  href={YOUTUBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING.snappy}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-3 text-xs font-mono uppercase tracking-wider text-neutral-200 backdrop-blur-md transition-colors duration-200 hover:border-orange-400/50 hover:text-white"
                >
                  <YouTubeIcon size={14} />
                  <span>YouTube</span>
                </motion.a>
              </div>

              <div className="text-left sm:text-right font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
                <div className="text-white/80">Creative Direction</div>
                <div className="mt-0.5">Available For Projects</div>
              </div>
            </div>
          </div>
        </div>

        {/* Crisp 1px SVG Border tracing the exact notched folder path */}
        <svg
          viewBox="0 0 1000 560"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <path
            d={FOLDER_PATH_SVG}
            fill="none"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </motion.div>
    </section>
  );
}
