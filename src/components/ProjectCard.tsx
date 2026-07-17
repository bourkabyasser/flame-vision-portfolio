import type { Project } from '../types';
import { motion } from 'framer-motion';

const accentBorders = [
  'hover:border-red-500 hover:shadow-[0_0_25px_rgba(239,68,68,0.25)]',
  'hover:border-yellow-400 hover:shadow-[0_0_25px_rgba(250,204,21,0.25)]',
  'hover:border-blue-400 hover:shadow-[0_0_25px_rgba(96,165,250,0.25)]',
];

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const borderClass = accentBorders[index % accentBorders.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className={`group relative border border-neutral-800 bg-black transition-all duration-500 ${borderClass}`}
    >
      <a
        href={project.external_link || '#'}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        <div className="aspect-4/3 overflow-hidden bg-neutral-900">
          {project.media_url ? (
            <img
              src={project.media_url}
              alt={project.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-neutral-700">
              <span className="text-xs uppercase tracking-widest">No Media</span>
            </div>
          )}
        </div>
        <div className="border-t border-neutral-800 p-6">
          <span className="mb-2 inline-block text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
            {project.category}
          </span>
          <h3 className="text-lg font-bold leading-tight text-white">{project.title}</h3>
        </div>
      </a>
    </motion.div>
  );
}