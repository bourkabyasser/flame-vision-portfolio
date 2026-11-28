import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownLeft, Mail } from 'lucide-react';
import { getProjects } from '../lib/supabase';
import type { Project } from '../types';
import ProjectCard from '../components/ProjectCard';
import LoadingSpinner from '../components/LoadingSpinner';
import Hero from '../components/hero/Hero';
import Navbar from '../components/Navbar';
import SideNav from '../components/SideNav';
import AboutSection from '../components/sections/AboutSection';
import SkillsSection from '../components/sections/SkillsSection';
import ProcessSection from '../components/sections/ProcessSection';
import ContactFolderCTA from '../components/sections/ContactFolderCTA';
import {
  InstagramIcon,
  YouTubeIcon,
  INSTAGRAM_URL,
  YOUTUBE_URL,
} from '../components/icons/SocialIcons';
import {
  DURATION,
  EASE,
  SPRING,
  VIEWPORT_ONCE,
  sectionHeaderReveal,
} from '../lib/motion';

export default function LandingPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProjects() {
      try {
        const data = await getProjects();
        setProjects(data);
      } catch (error) {
        console.error('Error fetching projects:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchProjects();
  }, []);

  // CRITICAL Fallback state requirement: If projects < 4, render placeholder cards displaying "Coming Soon..."
  const needsPlaceholders = projects.length < 4;
  const placeholderCount = needsPlaceholders ? 4 - projects.length : 0;

  return (
    <div className="relative bg-black text-white font-sans selection:bg-orange-500 selection:text-white antialiased flex flex-col min-h-screen">
      {/* Fixed top navbar */}
      <Navbar />

      {/* Floating frosted glass side navigation (desktop) */}
      <SideNav />

      {/* Hero section with new video */}
      <Hero />

      {/* Selected Works — content scrolls over a stationary orange streak field */}
      <section id="works" className="fv-streak-section relative z-10">
        <div className="fv-streak-pin" aria-hidden="true">
          <img
            src="/assets/orange-light-streaks.jpg"
            alt=""
            className="fv-streak-img"
            decoding="async"
          />
          <div className="fv-streak-veil" />
        </div>

        <div className="relative z-10 px-4 py-16 sm:px-6 sm:py-20 md:px-12 md:py-24 lg:px-24 lg:pl-28">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={sectionHeaderReveal}
            className="mb-10 flex items-end justify-between border-b border-white/15 pb-5 sm:mb-14"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-3 mb-2">
                <span className="h-2 w-2 shrink-0 rounded-full bg-orange-500" />
                <span className="text-[10px] uppercase tracking-[0.18em] text-neutral-200 font-mono sm:text-xs sm:tracking-[0.24em] fv-streak-copy">
                  01 // Portfolio
                </span>
              </div>
              <h2 className="fv-streak-copy text-3xl font-black uppercase tracking-tight text-white sm:text-4xl md:text-6xl">
                Selected Works
              </h2>
            </div>
            <ArrowDownLeft className="hidden sm:block h-5 w-5 text-neutral-200" aria-hidden="true" />
          </motion.div>

          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                key="works-loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: DURATION.micro, ease: EASE.smooth }}
              >
                <LoadingSpinner />
              </motion.div>
            ) : (
              <motion.div
                key="works-grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: DURATION.fast, ease: EASE.apple }}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4"
              >
                {/* Real Supabase fetched projects */}
                {projects.map((project, index) => (
                  <ProjectCard key={project.id} project={project} index={index} />
                ))}

                {/* CRITICAL Fallback state: Placeholder cards displaying "Coming Soon..." */}
                {Array.from({ length: placeholderCount }).map((_, i) => {
                  const slotNum = String(projects.length + i + 1).padStart(2, '0');
                  return (
                    <motion.div
                      key={`placeholder-${i}`}
                      initial={{ opacity: 0, y: 20, scale: 0.985 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={VIEWPORT_ONCE}
                      whileHover={{ y: -3 }}
                      transition={{
                        opacity: { duration: 0.45, ease: EASE.apple, delay: ((projects.length + i) % 4) * 0.06 },
                        y: SPRING.snappy,
                        scale: SPRING.snappy,
                      }}
                      className="fv-glass-card group relative flex flex-col overflow-hidden rounded-2xl select-none transition-colors duration-300 hover:border-orange-400/45"
                    >
                      {/* Minimal PROJECT.EXE window top bar */}
                      <div className="flex items-center justify-between border-b border-white/10 bg-black/70 px-3.5 py-2 font-mono text-[10px] tracking-[0.18em] text-neutral-500">
                        <span>SLOT_{slotNum}.EXE</span>
                        <div className="flex items-center gap-1" aria-hidden="true">
                          <span className="inline-flex h-3.5 w-3.5 items-center justify-center border border-white/15 text-[8px]">_</span>
                          <span className="inline-flex h-3.5 w-3.5 items-center justify-center border border-white/15 text-[8px]">□</span>
                          <span className="inline-flex h-3.5 w-3.5 items-center justify-center border border-white/15 text-[8px]">×</span>
                        </div>
                      </div>

                      <div className="relative flex aspect-4/3 flex-col items-center justify-center p-6 text-center">
                        <div
                          className="pointer-events-none absolute inset-0 opacity-20 transition-opacity duration-300 group-hover:opacity-50"
                          style={{
                            background:
                              'radial-gradient(circle at 50% 65%, rgba(255,90,0,0.35), rgba(59,91,255,0.18) 45%, transparent 72%)',
                          }}
                        />
                        <span className="relative text-base font-mono font-bold tracking-widest text-neutral-400 uppercase transition-colors duration-200 group-hover:text-neutral-200">
                          Coming Soon...
                        </span>
                      </div>

                      <div className="border-t border-white/10 px-5 py-4 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                        In Production
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        </div>
      </section>

      {/* ── Additional Sections ────────────────────────── */}
      <div className="relative z-10 border-t border-white/10">
        <AboutSection />
        <SkillsSection />
        <ProcessSection />
        <ContactFolderCTA />
      </div>

      {/* ── Footer ─────────────────────────────────────── */}
      <footer className="relative z-10 border-t border-white/10 bg-black px-4 py-10 sm:px-6 md:px-12 lg:pl-28 safe-pb">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold tracking-wider uppercase text-white">
              Flame Vision
            </span>
            <span className="text-sm text-neutral-700">|</span>
            <span className="font-mono text-xs text-neutral-500">
              © {new Date().getFullYear()} All rights reserved.
            </span>
          </div>

          <div className="flex items-center gap-5">
            <motion.a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              transition={SPRING.snappy}
              className="fv-liquid-glass flex h-11 w-11 items-center justify-center rounded-full text-neutral-300 transition-colors duration-200 hover:text-white"
              aria-label="Instagram"
            >
              <InstagramIcon size={17} />
            </motion.a>
            <motion.a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              transition={SPRING.snappy}
              className="fv-liquid-glass flex h-11 w-11 items-center justify-center rounded-full text-neutral-300 transition-colors duration-200 hover:text-white"
              aria-label="YouTube"
            >
              <YouTubeIcon size={17} />
            </motion.a>
            <motion.a
              href="mailto:contact@flamevision.com"
              whileHover={{ y: -2, scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              transition={SPRING.snappy}
              className="fv-liquid-glass flex h-11 w-11 items-center justify-center rounded-full text-neutral-300 transition-colors duration-200 hover:text-white"
              aria-label="Email Contact"
            >
              <Mail size={17} />
            </motion.a>
          </div>
        </div>
      </footer>
    </div>
  );
}
