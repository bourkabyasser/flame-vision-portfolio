import { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowDownLeft, ChevronRight } from 'lucide-react';
import { InstagramIcon, INSTAGRAM_URL } from '../icons/SocialIcons';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { DURATION, EASE, SPRING } from '../../lib/motion';

const ROLES = [
  'UI/UX Designer',
  'Web / App Developer',
  'Motion Graphics Editor',
  'Creative Director',
] as const;

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Pure GPU transform & opacity scroll depth (disabled cleanly under reduced motion)
  const videoY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [0, 64]);
  const videoScale = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1, 1] : [1, 1.06]);
  const contentY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [0, 36]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], reducedMotion ? [1, 1] : [1, 0.15]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reducedMotion) {
      video.pause();
    } else {
      video.play().catch(() => {
        // Muted + playsInline handles autoplay policy gracefully
      });
    }
  }, [reducedMotion]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen w-full bg-black text-white antialiased overflow-hidden flex flex-col justify-between selection:bg-orange-500 selection:text-white"
    >
      {/* ── Lightweight GPU Radial Backdrop (replaces expensive blurred 2nd video) ── */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 opacity-75"
          style={{
            background:
              'radial-gradient(ellipse 68% 72% at 72% 48%, rgba(255, 90, 0, 0.22) 0%, rgba(59, 91, 255, 0.18) 38%, rgba(0, 0, 0, 0.96) 76%)',
          }}
        />
      </div>

      {/* ── Primary Crisp Hero Video Stage with Scroll Depth ──────────── */}
      <motion.div
        style={{ y: videoY, scale: videoScale }}
        className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-center lg:justify-end overflow-hidden will-change-transform"
        aria-hidden="true"
      >
        <div
          className="relative h-full w-full lg:w-[62%] xl:w-[56%] flex items-center justify-center"
          style={{
            maskImage:
              'linear-gradient(to right, transparent 0%, black 22%, black 85%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 22%, black 85%, transparent 100%)',
          }}
        >
          <video
            ref={videoRef}
            src="/hero-video.mp4"
            autoPlay={!reducedMotion}
            loop
            muted
            playsInline
            preload="auto"
            className="h-full w-full object-cover object-center opacity-95"
          />
        </div>
      </motion.div>

      {/* ── Editorial Contrast Scrim & Vignette ─────────────────────── */}
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            'linear-gradient(90deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.58) 46%, rgba(0,0,0,0.18) 100%), linear-gradient(180deg, rgba(0,0,0,0.55) 0%, transparent 22%, transparent 74%, rgba(0,0,0,0.96) 100%)',
        }}
      />

      {/* ── Main Content with Staggered Apple Choreography ──────────── */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pt-32 pb-16 md:px-12 lg:pl-24 will-change-transform"
      >
        <div className="max-w-3xl">
          {/* Eyebrow Glass Pills */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.base, ease: EASE.apple, delay: 0.04 }}
            className="mb-7 flex flex-wrap items-center gap-3"
          >
            <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-neutral-200 backdrop-blur-xl shadow-[0_0_25px_rgba(255,90,0,0.12)]">
              <span className="relative flex h-2 w-2">
                {!reducedMotion && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
                )}
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500" />
              </span>
              <span>Creative Direction Studio</span>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/50 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 backdrop-blur-md">
              <span className="text-blue-400">SYS</span>
              <span>//</span>
              <span>FLAME_VISION.EXE</span>
            </span>
          </motion.div>

          {/* Staggered Display Headline */}
          <h1 className="text-5xl font-black uppercase tracking-tighter text-white sm:text-7xl md:text-8xl lg:text-[104px] leading-[0.92] select-none mb-7 drop-shadow-[0_10px_40px_rgba(0,0,0,0.85)]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: DURATION.slow, ease: EASE.apple, delay: 0.1 }}
              >
                FLAME
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block bg-gradient-to-r from-white via-orange-100 to-orange-400 bg-clip-text text-transparent"
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: DURATION.slow, ease: EASE.apple, delay: 0.18 }}
              >
                VISION
              </motion.span>
            </span>
          </h1>

          {/* Rotating Discipline Ticker */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.base, ease: EASE.apple, delay: 0.28 }}
            className="mb-10 h-12 overflow-hidden flex items-center"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={ROLES[roleIndex]}
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -16, opacity: 0 }}
                transition={{ duration: 0.36, ease: EASE.apple }}
                className="flex items-center gap-3 text-lg sm:text-2xl font-medium tracking-wide text-neutral-300"
              >
                <span className="h-[2px] w-8 bg-gradient-to-r from-orange-500 to-blue-500 inline-block rounded-full" />
                <span className="text-white font-semibold">{ROLES[roleIndex]}</span>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Action Row with Calibrated Tactile Springs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.base, ease: EASE.apple, delay: 0.36 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <motion.button
              onClick={() => scrollToSection('works')}
              type="button"
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.965 }}
              transition={SPRING.snappy}
              className="fv-glass-pill group inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white cursor-pointer"
            >
              <span>View Selected Works</span>
              <ChevronRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1" />
            </motion.button>

            <motion.button
              onClick={() => scrollToSection('contact')}
              type="button"
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.965 }}
              transition={SPRING.snappy}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.06] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur-xl transition-colors duration-200 hover:bg-white hover:text-black cursor-pointer"
            >
              <span>Let&apos;s Talk</span>
            </motion.button>

            <motion.a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Flame Vision Instagram"
              whileHover={{ scale: 1.06, y: -1 }}
              whileTap={{ scale: 0.93 }}
              transition={SPRING.snappy}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/60 text-neutral-300 backdrop-blur-xl transition-colors duration-200 hover:border-orange-400/60 hover:text-white"
            >
              <InstagramIcon size={17} />
            </motion.a>
          </motion.div>
        </div>
      </motion.div>

      {/* ── Bottom Status Rail ───────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: DURATION.slow, ease: EASE.apple, delay: 0.45 }}
        className="relative z-10 border-t border-white/10 bg-black/50 px-6 py-4 backdrop-blur-md md:px-12 lg:pl-24"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between text-[11px] font-mono uppercase tracking-[0.22em] text-neutral-400">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-orange-500 to-blue-500" />
            <span>UI/UX · Development · Motion</span>
          </div>

          <motion.button
            type="button"
            onClick={() => scrollToSection('works')}
            whileHover={{ x: -2, y: 1 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING.snappy}
            className="inline-flex items-center gap-2 text-neutral-300 hover:text-orange-400 transition-colors cursor-pointer"
          >
            <span className="hidden sm:inline">Explore Works</span>
            <ArrowDown className="h-3.5 w-3.5 sm:hidden" />
            <ArrowDownLeft className="hidden h-4 w-4 sm:inline" />
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
