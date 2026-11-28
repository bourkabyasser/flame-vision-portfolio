import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownLeft, ArrowRight } from 'lucide-react';
import {
  DURATION,
  EASE,
  SPRING,
  VIEWPORT_ONCE,
  sectionHeaderReveal,
} from '../../lib/motion';

const STEPS = [
  {
    num: '01',
    eyebrow: 'PHASE 01 // STRATEGY',
    title: 'Discovery',
    desc: 'Research, goals, and creative direction aligned with your vision.',
    detail:
      'We define positioning, audience touchpoints, and visual direction before a single pixel or frame is locked in.',
    orb: { x: 0, y: -120, scale: 1.02 },
  },
  {
    num: '02',
    eyebrow: 'PHASE 02 // VISUAL SYSTEM',
    title: 'Design',
    desc: 'Wireframes, visual systems, and motion concepts brought to life.',
    detail:
      'Frosted glass hierarchy, solar color gradients, typography, and interactive prototypes crafted with precision.',
    orb: { x: 64, y: -76, scale: 1.14 },
  },
  {
    num: '03',
    eyebrow: 'PHASE 03 // ENGINEERING',
    title: 'Development',
    desc: 'Pixel-perfect builds with performance and accessibility in mind.',
    detail:
      'Fluid React + TypeScript architecture, smooth motion choreography, and responsive polish across every screen.',
    orb: { x: -58, y: -84, scale: 1.08 },
  },
  {
    num: '04',
    eyebrow: 'PHASE 04 // LAUNCH',
    title: 'Delivery',
    desc: 'Launch, handoff, and polish — ready to ignite your audience.',
    detail:
      'Production deployment, asset optimization, and final QA so your digital presence makes an immediate impact.',
    orb: { x: 0, y: -36, scale: 1.2 },
  },
] as const;

export default function ProcessSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = STEPS[activeIdx];

  const handleNext = () => {
    setActiveIdx((i) => (i + 1) % STEPS.length);
  };

  return (
    <section
      id="process"
      className="relative bg-black px-4 py-16 sm:px-6 sm:py-20 md:px-12 md:py-24 lg:px-24 lg:pl-28"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={sectionHeaderReveal}
          className="mb-14 flex items-end justify-between border-b border-white/10 pb-5"
        >
          <div>
            <div className="mb-2 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              <span className="font-mono text-xs uppercase tracking-[0.24em] text-neutral-400">
                04 // Workflow
              </span>
            </div>
            <h2 className="text-3xl font-black uppercase tracking-tight text-white sm:text-4xl md:text-5xl">
              Process
            </h2>
          </div>
          <ArrowDownLeft className="hidden sm:block h-5 w-5 text-neutral-500" aria-hidden="true" />
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left: Interactive Phase Selector with shared highlight pill */}
          <div className="lg:col-span-6 space-y-3">
            {STEPS.map((step, i) => {
              const isActive = i === activeIdx;
              return (
                <motion.button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveIdx(i)}
                  whileHover={{ x: isActive ? 0 : 3 }}
                  whileTap={{ scale: 0.985 }}
                  transition={SPRING.snappy}
                  className={`relative w-full text-left rounded-2xl border p-4 transition-colors duration-200 cursor-pointer sm:p-5 ${
                    isActive
                      ? 'border-orange-500/55'
                      : 'fv-liquid-glass hover:border-white/25'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="processActiveCard"
                      transition={SPRING.surface}
                      className="pointer-events-none absolute inset-0 rounded-2xl bg-[#260600]/85 shadow-[0_0_32px_rgba(255,72,0,0.16)]"
                    />
                  )}

                  <div className="relative z-10 flex items-start gap-4">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-bold transition-colors duration-200 ${
                        isActive
                          ? 'border-orange-400 bg-orange-500 text-black'
                          : 'border-white/15 bg-black text-neutral-400'
                      }`}
                    >
                      {step.num}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold uppercase tracking-wide text-white">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-neutral-400">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right: Radiant Solar Ember UI Preview Card (GPU transforms only) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: DURATION.base, ease: EASE.apple, delay: 0.1 }}
            className="lg:col-span-6 flex justify-center"
          >
            <div
              className="relative w-full max-w-md overflow-hidden rounded-[28px] border border-white/15 p-7 sm:p-8 shadow-[0_30px_90px_rgba(255,72,0,0.16)]"
              style={{ backgroundColor: '#260600' }}
            >
              {/* Layered Solar Orb animated strictly via GPU x, y, scale (no layout left/top) */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="h-80 w-80 rounded-full will-change-transform"
                  animate={{
                    x: current.orb.x,
                    y: current.orb.y,
                    scale: current.orb.scale,
                  }}
                  transition={SPRING.gentle}
                  style={{
                    background:
                      'radial-gradient(circle, rgba(255,232,102,0.92) 0%, rgba(255,102,0,0.72) 34%, rgba(255,60,0,0.16) 62%, transparent 78%)',
                  }}
                />
              </div>
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 0%, rgba(20,3,0,0.82) 55%, #120200 100%)',
                }}
              />

              {/* Segmented Top Progress Bars */}
              <div className="relative z-10 mb-28 grid grid-cols-4 gap-2">
                {STEPS.map((s, idx) => (
                  <button
                    key={s.num}
                    type="button"
                    aria-label={`Select step ${s.title}`}
                    onClick={() => setActiveIdx(idx)}
                    className="relative h-[3px] overflow-hidden rounded-full bg-white/25 hover:bg-white/40 transition-colors cursor-pointer"
                  >
                    <motion.span
                      className="absolute inset-0 origin-left rounded-full bg-white"
                      initial={false}
                      animate={{ scaleX: idx <= activeIdx ? 1 : 0 }}
                      transition={{ duration: DURATION.fast, ease: EASE.apple }}
                    />
                  </button>
                ))}
              </div>

              {/* Card Body Copy + Tactile Pill Actions */}
              <div className="relative z-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.num}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: DURATION.fast, ease: EASE.apple }}
                  >
                    <span className="inline-block font-mono text-[10px] uppercase tracking-[0.22em] text-orange-200/80 mb-2">
                      {current.eyebrow}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white mb-3">
                      {current.num}. {current.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-orange-100/75 mb-7 min-h-[3.25rem]">
                      {current.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="space-y-2.5">
                  <motion.button
                    type="button"
                    onClick={handleNext}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.975 }}
                    transition={SPRING.snappy}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-3 text-xs font-bold uppercase tracking-[0.16em] text-black cursor-pointer"
                  >
                    <span>
                      {activeIdx < STEPS.length - 1 ? 'Next Phase' : 'Restart Process'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </motion.button>

                  <motion.a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .getElementById('contact')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.975 }}
                    transition={SPRING.snappy}
                    className="flex w-full items-center justify-center rounded-full border border-white/15 bg-white/[0.08] py-3 text-xs font-medium uppercase tracking-[0.16em] text-white/90 backdrop-blur-md transition-colors hover:bg-white/15"
                  >
                    Start a Project
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
