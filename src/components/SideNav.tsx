import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Sparkles,
  FolderKanban,
  Terminal,
  Layers,
  Workflow,
  Mail,
} from 'lucide-react';
import { useActiveSection } from '../hooks/useActiveSection';
import { DURATION, EASE, SPRING } from '../lib/motion';

const SECTIONS = [
  { id: 'hero', label: 'Hero', icon: Sparkles },
  { id: 'works', label: 'Projects', icon: FolderKanban },
  { id: 'about', label: 'About', icon: Terminal },
  { id: 'skills', label: 'Skills', icon: Layers },
  { id: 'process', label: 'Process', icon: Workflow },
  { id: 'contact', label: 'Contact', icon: Mail },
] as const;

const SECTION_IDS = SECTIONS.map((s) => s.id);

export default function SideNav() {
  const activeId = useActiveSection(SECTION_IDS);
  const [lightGlass, setLightGlass] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.aside
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: DURATION.slow, ease: EASE.apple, delay: 0.25 }}
      aria-label="Quick section navigation"
      className="fixed left-5 top-1/2 z-30 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3"
    >
      {/* Outer frosted dual-rim frame */}
      <div className="relative rounded-full p-[3px] border border-white/15 bg-white/[0.03] backdrop-blur-2xl shadow-[0_16px_50px_rgba(0,0,0,0.75)]">
        {/* Subtle cobalt-to-ember specular glow behind capsule */}
        <div
          className="pointer-events-none absolute -inset-[1px] rounded-full opacity-55"
          style={{
            background:
              'linear-gradient(180deg, rgba(59,91,255,0.22) 0%, rgba(255,255,255,0.06) 50%, rgba(255,90,0,0.24) 100%)',
          }}
        />

        <nav
          className={`relative flex flex-col items-center gap-1.5 rounded-full px-1.5 py-2 transition-colors duration-300 ${
            lightGlass
              ? 'bg-gradient-to-b from-blue-400/35 via-white/25 to-orange-400/35 border border-white/30'
              : 'bg-[#09090d]/85 border border-white/10'
          }`}
        >
          {SECTIONS.map((section) => {
            const Icon = section.icon;
            const isActive = activeId === section.id;
            const isHovered = hoveredId === section.id;

            return (
              <motion.button
                key={section.id}
                type="button"
                onClick={() => scrollTo(section.id)}
                onHoverStart={() => setHoveredId(section.id)}
                onHoverEnd={() => setHoveredId(null)}
                onFocus={() => setHoveredId(section.id)}
                onBlur={() => setHoveredId(null)}
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.9 }}
                transition={SPRING.snappy}
                aria-label={`Jump to ${section.label}`}
                aria-current={isActive ? 'true' : undefined}
                className="relative flex h-10 w-10 items-center justify-center rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
              >
                {isActive && (
                  <motion.span
                    layoutId="sideNavActivePill"
                    transition={SPRING.pill}
                    className={`absolute inset-0 rounded-full ${
                      lightGlass
                        ? 'bg-white/45 border border-white/60 shadow-[0_0_20px_rgba(255,255,255,0.35)]'
                        : 'bg-white shadow-[0_0_24px_rgba(255,255,255,0.45)]'
                    }`}
                  />
                )}

                <Icon
                  size={16}
                  className={`relative z-10 transition-colors duration-200 ${
                    isActive
                      ? lightGlass
                        ? 'text-white'
                        : 'text-black'
                      : lightGlass
                        ? 'text-white/75'
                        : 'text-neutral-400 hover:text-white'
                  }`}
                />

                {/* Spring-animated floating glass tooltip */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.span
                      initial={{ opacity: 0, x: -6, scale: 0.92 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: -4, scale: 0.94 }}
                      transition={SPRING.snappy}
                      className="pointer-events-none absolute left-14 whitespace-nowrap rounded-full border border-white/15 bg-black/90 px-3 py-1 text-[11px] font-mono uppercase tracking-[0.18em] text-white backdrop-blur-xl shadow-lg"
                    >
                      {section.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}

          <div className="my-0.5 h-px w-5 bg-white/15" />

          {/* Toggle Frosted Cobalt/Ember vs Obsidian Glass rail mode */}
          <motion.button
            type="button"
            onClick={() => setLightGlass((v) => !v)}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.88, rotate: 90 }}
            transition={SPRING.snappy}
            title="Switch glass rail mode"
            aria-label="Switch glass rail mode"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] cursor-pointer"
          >
            <span
              className="h-3 w-3 rounded-full"
              style={{
                background: lightGlass
                  ? 'linear-gradient(135deg, #09090d, #260600)'
                  : 'linear-gradient(135deg, #4f70ff, #ff6a1a)',
              }}
            />
          </motion.button>
        </nav>
      </div>
    </motion.aside>
  );
}
