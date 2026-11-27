import type { Project } from '../types';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EASE, SPRING, VIEWPORT_ONCE } from '../lib/motion';

const accentBorders = [
  'hover:border-orange-500/55',
  'hover:border-blue-500/55',
  'hover:border-amber-400/55',
];

const accentAuras = [
  'radial-gradient(circle at 50% 100%, rgba(255,90,0,0.22), transparent 70%)',
  'radial-gradient(circle at 50% 100%, rgba(59,91,255,0.22), transparent 70%)',
  'radial-gradient(circle at 50% 100%, rgba(255,180,40,0.2), transparent 70%)',
];

interface ProjectCardProps {
  project: Project;
  index: number;
}

function isVideoUrl(url: string | null): boolean {
  if (!url) return false;
  return /\.(mp4|webm|ogg|mov)($|\?)/i.test(url);
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const borderClass = accentBorders[index % accentBorders.length];
  const auraGradient = accentAuras[index % accentAuras.length];
  const fileIndex = String(index + 1).padStart(2, '0');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.985 }}
      transition={{
        opacity: { duration: 0.45, ease: EASE.apple, delay: (index % 4) * 0.06 },
        y: SPRING.snappy,
        scale: SPRING.snappy,
      }}
      className={`group relative rounded-2xl border border-white/12 bg-neutral-950/80 backdrop-blur-xl overflow-hidden transition-colors duration-300 ${borderClass}`}
    >
      {/* Pre-composited hover aura (pure opacity transition, zero box-shadow repaint) */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: auraGradient }}
        aria-hidden="true"
      />

      {/* Retro PROJECT_XX.EXE window bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 bg-black/70 px-3.5 py-2 font-mono text-[10px] tracking-[0.18em] text-neutral-400">
        <span className="truncate uppercase">PROJECT_{fileIndex}.EXE</span>
        <div className="flex items-center gap-1 text-neutral-500 select-none" aria-hidden="true">
          <span className="inline-flex h-3.5 w-3.5 items-center justify-center border border-white/20 text-[8px]">
            _
          </span>
          <span className="inline-flex h-3.5 w-3.5 items-center justify-center border border-white/20 text-[8px]">
            □
          </span>
          <span className="inline-flex h-3.5 w-3.5 items-center justify-center border border-white/20 text-[8px]">
            ×
          </span>
        </div>
      </div>

      <a
        href={project.external_link || '#'}
        target={project.external_link ? '_blank' : '_self'}
        rel="noopener noreferrer"
        className="relative z-10 block"
      >
        {/* Media Container */}
        <div className="relative aspect-4/3 overflow-hidden bg-neutral-900">
          {project.media_url ? (
            isVideoUrl(project.media_url) ? (
              <video
                src={project.media_url}
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
            ) : (
              <img
                src={project.media_url}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                loading="lazy"
              />
            )
          ) : (
            <div className="flex h-full w-full items-center justify-center text-neutral-600 bg-neutral-950">
              <span className="text-xs uppercase tracking-widest font-mono">
                No Media Provided
              </span>
            </div>
          )}

          {/* Subtle gradient scrim + external link pill */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-25" />

          {project.external_link && (
            <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/75 text-white opacity-0 scale-90 backdrop-blur-md transition-[opacity,transform] duration-200 ease-out group-hover:opacity-100 group-hover:scale-100">
              <ArrowUpRight className="h-4 w-4" />
            </div>
          )}
        </div>

        {/* Card Footer */}
        <div className="border-t border-white/10 p-5 flex items-end justify-between gap-3">
          <div>
            <span className="mb-1.5 inline-flex items-center gap-2 text-[10px] font-mono font-semibold uppercase tracking-[0.22em] text-orange-400">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
              {project.category}
            </span>
            <h3 className="text-base font-bold leading-snug text-white transition-colors duration-200 group-hover:text-orange-100">
              {project.title}
            </h3>
          </div>
          <span className="font-mono text-[10px] text-neutral-500 uppercase">
            #{fileIndex}
          </span>
        </div>
      </a>
    </motion.div>
  );
}
