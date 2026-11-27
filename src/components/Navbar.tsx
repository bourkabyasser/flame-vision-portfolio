import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownLeft, ChevronRight } from 'lucide-react';
import { useActiveSection } from '../hooks/useActiveSection';
import { DURATION, EASE, SPRING } from '../lib/motion';

const SECTION_IDS = ['hero', 'works', 'about', 'skills', 'process', 'contact'] as const;

const NAV_LINKS = [
  { id: 'works', label: 'Projects', href: '#works' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'process', label: 'Process', href: '#process' },
] as const;

function scrollTo(href: string) {
  const el = document.querySelector(href);
  el?.scrollIntoView({ behavior: 'smooth' });
}

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    setTimeout(() => scrollTo(href), 70);
  };

  return (
    <>
      {/* ── Main Header ─────────────────────────────────────── */}
      <motion.header
        initial={{ y: -18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: DURATION.base, ease: EASE.apple }}
        className={`fixed top-0 inset-x-0 z-30 px-5 sm:px-8 lg:px-12 py-3.5 backdrop-blur-xl transition-colors duration-300 ${
          scrolled
            ? 'bg-black/80 border-b border-white/10'
            : 'bg-black/20 border-b border-white/[0.06]'
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-row items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#hero');
            }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING.snappy}
            className="flex flex-row items-center gap-3 select-none group"
            aria-label="Flame Vision home"
          >
            <div className="relative rounded-full p-[1.5px] bg-gradient-to-tr from-orange-500/80 via-amber-300/40 to-blue-500/70">
              <img
                src="/logo.jpg"
                alt="Flame Vision logo"
                className="h-9 w-9 rounded-full object-cover bg-black"
              />
            </div>
            <span className="text-[19px] sm:text-[22px] tracking-tight text-white font-semibold select-none">
              Flame Vision
            </span>
          </motion.a>

          {/* Desktop centre glass pill nav with shared Apple active indicator */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex flex-row items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] px-2 py-1.5 text-sm text-neutral-300 backdrop-blur-xl"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={SPRING.snappy}
                  className={`relative rounded-full px-4 py-1.5 text-[13px] font-medium tracking-wide transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="topNavActivePill"
                      transition={SPRING.pill}
                      className="absolute inset-0 rounded-full bg-white/12 border border-white/15"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </motion.a>
              );
            })}
          </nav>

          {/* Desktop CTA + corner directional cue */}
          <div className="hidden md:flex items-center gap-4">
            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={SPRING.snappy}
              className={`fv-glass-pill group inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white ${
                activeId === 'contact' ? 'ring-1 ring-orange-300/60' : ''
              }`}
            >
              <span>Let&apos;s Talk</span>
              <ChevronRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </motion.a>
            <ArrowDownLeft className="hidden xl:block h-4 w-4 text-neutral-500" aria-hidden="true" />
          </div>

          {/* Mobile hamburger */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            transition={SPRING.snappy}
            className="md:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5 rounded-full border border-white/15 bg-white/[0.05] backdrop-blur-md z-40 relative cursor-pointer"
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
          >
            <motion.span
              className="block h-[1.5px] w-4 bg-white rounded-full origin-center"
              animate={isMobileMenuOpen ? { rotate: 45, y: 4.5 } : { rotate: 0, y: 0 }}
              transition={SPRING.snappy}
            />
            <motion.span
              className="block h-[1.5px] w-4 bg-white rounded-full"
              animate={{ opacity: isMobileMenuOpen ? 0 : 1, scaleX: isMobileMenuOpen ? 0 : 1 }}
              transition={{ duration: DURATION.micro }}
            />
            <motion.span
              className="block h-[1.5px] w-4 bg-white rounded-full origin-center"
              animate={isMobileMenuOpen ? { rotate: -45, y: -4.5 } : { rotate: 0, y: 0 }}
              transition={SPRING.snappy}
            />
          </motion.button>
        </div>
      </motion.header>

      {/* ── Mobile Overlay with Spring Sheet Choreography ────── */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION.fast, ease: EASE.smooth }}
            className="fixed inset-0 z-20 bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center md:hidden"
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-45"
              style={{
                background:
                  'radial-gradient(circle at 50% 35%, rgba(255, 90, 0, 0.22), rgba(59, 91, 255, 0.14) 50%, transparent 75%)',
              }}
            />
            <nav className="relative z-10 flex flex-col items-center gap-7">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="text-3xl font-semibold tracking-tight text-neutral-300 hover:text-white transition-colors duration-200"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ ...SPRING.surface, delay: 0.04 * i }}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#contact');
                }}
                whileTap={{ scale: 0.96 }}
                className="fv-glass-pill mt-4 inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold uppercase tracking-[0.16em] text-white"
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ ...SPRING.surface, delay: 0.2 }}
              >
                <span>Let&apos;s Talk</span>
                <ChevronRight className="h-4 w-4" />
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
