import { motion } from 'framer-motion';
import { ArrowDownLeft } from 'lucide-react';
import DitheredStudioWindow from '../DitheredStudioWindow';
import {
  DURATION,
  EASE,
  VIEWPORT_ONCE,
  sectionHeaderReveal,
} from '../../lib/motion';

const STATS = [
  { title: 'UI / UX', sub: 'Systems' },
  { title: 'Full-Stack', sub: 'React + TS' },
  { title: 'Motion', sub: 'AE / 3D' },
] as const;

export default function AboutSection() {
  return (
    <section id="about" className="relative px-4 py-16 sm:px-6 sm:py-20 md:px-12 md:py-24 lg:px-24 lg:pl-28">
      <div className="mx-auto max-w-6xl">
        {/* Hairline rule + section eyebrow */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={sectionHeaderReveal}
          className="mb-12 flex items-center justify-between border-b border-white/10 pb-4"
        >
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-orange-500" />
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400 sm:text-xs sm:tracking-[0.24em]">
              02 // Studio Direction
            </span>
          </div>
          <ArrowDownLeft className="h-4 w-4 text-neutral-500" aria-hidden="true" />
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left: Retro Monochrome Dithered PROJECT.EXE Window */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: DURATION.base, ease: EASE.apple }}
            className="lg:col-span-6"
          >
            <DitheredStudioWindow />
          </motion.div>

          {/* Right: Deep Ember Surface Studio Manifesto */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: DURATION.base, ease: EASE.apple, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="fv-ember-surface relative overflow-hidden rounded-3xl border border-white/12 p-6 sm:p-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
              {/* Soft radial solar glow (pure gradient, zero blur filter repaint) */}
              <div
                className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-45"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,228,94,0.65) 0%, rgba(255,72,0,0.35) 38%, transparent 72%)',
                }}
              />

              <span className="relative inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-orange-400 mb-3">
                About Flame Vision
              </span>

              <h2 className="relative text-[1.7rem] sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white mb-6 leading-[1.05]">
                Design, Code &amp; Motion In Sync.
              </h2>

              <div className="relative space-y-4 text-sm sm:text-base text-neutral-300 leading-relaxed">
                <p>
                  Flame Vision is a creative direction studio blending UI/UX design,
                  web development, and motion graphics into cohesive digital
                  experiences that feel alive.
                </p>
                <p className="text-neutral-400">
                  From tactile frosted interfaces to bold monochrome systems and
                  high-velocity motion pieces, every build is crafted with intent —
                  sharp usability paired with a glowing obsidian-and-ember aesthetic.
                </p>
              </div>

              <div className="relative mt-8 grid grid-cols-3 gap-2 border-t border-white/10 pt-6 sm:gap-4">
                {STATS.map((stat, i) => (
                  <motion.div
                    key={stat.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{
                      duration: DURATION.base,
                      ease: EASE.apple,
                      delay: 0.14 + i * 0.06,
                    }}
                  >
                    <div className="text-sm sm:text-xl font-bold text-white leading-tight">
                      {stat.title}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                      {stat.sub}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
