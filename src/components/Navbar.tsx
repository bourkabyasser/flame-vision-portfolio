import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useActiveSection } from '../hooks/useActiveSection';
import { DURATION, EASE, SPRING } from '../lib/motion';

const SECTION_IDS = ['hero', 'works', 'about', 'skills', 'process', 'contact'] as const;

const NAV_LINKS = [
  { id: 'works', label: 'Projects', href: '#works' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'process', label: 'Process', href: '#process' },
] as const;

function scrollToEl(href: string) {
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
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMobileMenuOpen]);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    setTimeout(() => scrollToEl(href), 80);
  };

  return (
    <>
      {/* ── Main Header ─────────────────────────── */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: DURATION.base, ease: EASE.apple }}
        className={`fixed top-0 inset-x-0 z-30 transition-all duration-300 ${
          scrolled
            ? 'py-3 px-4 sm:px-8 lg:px-12'
            : 'py-4 px-4 sm:px-8 lg:px-12 border-b border-white/[0.05]'
        }`}
        style={
          scrolled
            ? {
                background: 'rgba(6, 6, 8, 0.62)',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                backdropFilter: 'blur(28px) saturate(160%)',
                WebkitBackdropFilter: 'blur(28px) saturate(160%)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.07)',
              }
            : {
                background: 'rgba(0,0,0,0.12)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
              }
        }
      >
        <div className="mx-auto flex max-w-7xl flex-row items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#hero"
            onClick={(e) => { e.preventDefault(); handleNavClick('#hero'); }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING.snappy}
            className="flex flex-row items-center gap-2.5 select-none"
            aria-label="Flame Vision home"
          >
            <div
              className="relative rounded-full p-[1.5px]"
              style={{
                background: 'linear-gradient(135deg, rgba(255,90,0,0.8), rgba(255,200,100,0.4), rgba(59,91,255,0.7))',
                boxShadow: '0 0 18px rgba(255,90,0,0.4)',
              }}
            >
              <img src="/logo.jpg" alt="Flame Vision logo" className="h-8 w-8 sm:h-9 sm:w-9 rounded-full object-cover bg-black" />
            </div>
            <span className="text-[17px] sm:text-[20px] tracking-tight text-white font-semibold">
              Flame Vision
            </span>
          </motion.a>

          {/* Desktop Liquid Glass pill nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex flex-row items-center gap-0.5 rounded-full px-2 py-1.5"
            style={{
              background: 'rgba(255,255,255,0.055)',
              border: '1px solid rgba(255,255,255,0.11)',
              backdropFilter: 'blur(20px) saturate(140%)',
              WebkitBackdropFilter: 'blur(20px) saturate(140%)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.09), 0 4px 24px rgba(0,0,0,0.3)',
            }}
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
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
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: 'rgba(255,255,255,0.13)',
                        border: '1px solid rgba(255,255,255,0.18)',
                        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.18)',
                      }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </motion.a>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <motion.a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}
              whileHover={{ y: -1.5, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              transition={SPRING.snappy}
              className="fv-glass-pill group inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-white"
            >
              <span>Let&apos;s Talk</span>
              <ChevronRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </motion.a>
          </div>

          {/* Mobile hamburger — Liquid Glass button */}
          <motion.button
            whileTap={{ scale: 0.88 }}
            transition={SPRING.snappy}
            className="md:hidden relative z-40 flex flex-col justify-center items-center w-10 h-10 gap-[5.5px] rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            style={{
              background: isMobileMenuOpen
                ? 'rgba(255,90,0,0.2)'
                : 'rgba(255,255,255,0.075)',
              border: `1px solid ${isMobileMenuOpen ? 'rgba(255,130,60,0.5)' : 'rgba(255,255,255,0.14)'}`,
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.12)',
              transition: 'background 0.22s ease, border-color 0.22s ease',
            }}
          >
            <motion.span
              className="block h-[1.5px] w-[18px] bg-white rounded-full origin-center"
              animate={isMobileMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              transition={SPRING.snappy}
            />
            <motion.span
              className="block h-[1.5px] w-[18px] bg-white rounded-full"
              animate={{ opacity: isMobileMenuOpen ? 0 : 1, scaleX: isMobileMenuOpen ? 0 : 1 }}
              transition={{ duration: DURATION.micro }}
            />
            <motion.span
              className="block h-[1.5px] w-[18px] bg-white rounded-full origin-center"
              animate={isMobileMenuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              transition={SPRING.snappy}
            />
          </motion.button>
        </div>
      </motion.header>

      {/* ── Mobile Full-Screen Liquid Glass Sheet ── */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.26, ease: EASE.apple }}
            className="fixed inset-0 z-20 flex flex-col md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            style={{
              background: 'rgba(5, 5, 7, 0.95)',
              backdropFilter: 'blur(32px) saturate(160%)',
              WebkitBackdropFilter: 'blur(32px) saturate(160%)',
            }}
          >
            {/* Specular top edge */}
            <div
              className="pointer-events-none absolute top-0 inset-x-0 h-px"
              style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.22) 50%, transparent 100%)' }}
            />
            {/* Warm ambient glow */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: 'radial-gradient(ellipse 80% 50% at 50% 25%, rgba(255,90,0,0.16), rgba(59,91,255,0.08) 60%, transparent 85%)',
              }}
            />

            {/* Nav items */}
            <nav className="relative z-10 flex flex-1 flex-col items-center justify-center gap-2.5 px-6 pt-28 pb-16">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 14 }}
                  transition={{ ...SPRING.surface, delay: 0.045 * i }}
                  className="w-full max-w-sm"
                >
                  <motion.div
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center justify-between w-full rounded-2xl px-6 py-4 transition-colors duration-200"
                    style={{
                      background: activeId === link.id
                        ? 'rgba(255,255,255,0.1)'
                        : 'rgba(255,255,255,0.045)',
                      border: `1px solid ${activeId === link.id ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.08)'}`,
                      boxShadow: activeId === link.id
                        ? 'inset 0 1px 0 rgba(255,255,255,0.14), 0 4px 24px rgba(0,0,0,0.4)'
                        : 'inset 0 1px 0 rgba(255,255,255,0.05)',
                    }}
                  >
                    <span className={`text-xl font-semibold tracking-tight ${activeId === link.id ? 'text-white' : 'text-neutral-300'}`}>
                      {link.label}
                    </span>
                    {activeId === link.id && (
                      <span
                        className="h-2 w-2 rounded-full bg-orange-500"
                        style={{ boxShadow: '0 0 8px rgba(255,90,0,0.7)' }}
                      />
                    )}
                  </motion.div>
                </motion.a>
              ))}

              <motion.a
                href="#contact"
                onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 14 }}
                transition={{ ...SPRING.surface, delay: 0.22 }}
                className="mt-5 w-full max-w-sm"
              >
                <motion.div
                  whileTap={{ scale: 0.965 }}
                  className="fv-glass-pill inline-flex w-full items-center justify-center gap-2 rounded-2xl px-8 py-4 text-sm font-bold uppercase tracking-[0.16em] text-white"
                >
                  <span>Let&apos;s Talk</span>
                  <ChevronRight className="h-4 w-4" />
                </motion.div>
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
