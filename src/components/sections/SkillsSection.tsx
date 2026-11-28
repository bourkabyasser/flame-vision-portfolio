import { motion } from 'framer-motion';
import { ArrowDownLeft } from 'lucide-react';
import {
  SPRING,
  VIEWPORT_ONCE,
  gridItemReveal,
  sectionHeaderReveal,
  staggerGrid,
} from '../../lib/motion';

const SKILLS = [
  { name: 'Figma', role: 'Interface & Systems', color: '#ff6b35' },
  { name: 'React', role: 'Component Architecture', color: '#4f70ff' },
  { name: 'Tailwind', role: 'Design Tokens', color: '#38BDF8' },
  { name: 'Supabase', role: 'Auth & Storage', color: '#3ECF8E' },
  { name: 'After Effects', role: 'Motion Direction', color: '#9999FF' },
  { name: 'Premiere Pro', role: 'Editorial & Cut', color: '#EA77FF' },
  { name: 'AI Tools', role: 'Rapid Ideation', color: '#ffb84d' },
  { name: 'TypeScript', role: 'Type-Safe Builds', color: '#60a5fa' },
];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative border-y border-white/10 bg-black px-4 py-16 sm:px-6 sm:py-20 md:px-12 md:py-24 lg:px-24 lg:pl-28"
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
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              <span className="font-mono text-xs uppercase tracking-[0.24em] text-neutral-400">
                03 // Capabilities
              </span>
            </div>
            <h2 className="text-3xl font-black uppercase tracking-tight text-white sm:text-4xl md:text-5xl">
              Skills &amp; Tools
            </h2>
          </div>
          <ArrowDownLeft className="hidden sm:block h-5 w-5 text-neutral-500" aria-hidden="true" />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerGrid}
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4"
        >
          {SKILLS.map((skill) => (
            <motion.div
              key={skill.name}
              variants={gridItemReveal}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              transition={SPRING.snappy}
              className="fv-glass-card group relative min-w-0 overflow-hidden rounded-2xl p-4 transition-colors duration-300 hover:border-orange-500/45 cursor-default sm:p-6"
            >
              {/* Soft radial solar glow (pure GPU opacity crossfade, zero blur filter) */}
              <div
                className="pointer-events-none absolute -bottom-14 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full opacity-25 transition-opacity duration-300 group-hover:opacity-85"
                style={{
                  background: `radial-gradient(circle, rgba(255,228,94,0.85) 0%, ${skill.color}66 42%, transparent 72%)`,
                }}
              />

              <div className="relative z-10 flex flex-col items-start gap-4">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-black/60 font-mono text-xs font-bold uppercase tracking-wider shadow-inner transition-transform duration-300 ease-out group-hover:scale-105"
                  style={{ color: skill.color }}
                >
                  {skill.name.slice(0, 2)}
                </div>

                <div>
                  <div className="text-sm font-bold tracking-tight text-white">
                    {skill.name}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                    {skill.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
