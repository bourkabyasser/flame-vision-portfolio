import { useEffect, useState, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getProjects } from '../lib/supabase';
import type { Project } from '../types';
import RotatingText from '../components/RotatingText';
import ProjectCard from '../components/ProjectCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { Camera, Mail, ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function LandingPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const heroRef = useRef<HTMLDivElement>(null);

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

  useGSAP(() => {
    if (!heroRef.current) return;
    
    const tl = gsap.timeline();
    tl.from('.hero-logo', { scale: 0.8, opacity: 0, duration: 1, ease: 'power4.out' })
      .from('.hero-title', { y: 100, opacity: 0, duration: 1.2, ease: 'power4.out' }, '-=0.6')
      .from('.hero-subtitle', { y: 50, opacity: 0, duration: 1, ease: 'power3.out' }, '-=0.8')
      .from('.hero-cta', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6');
  }, { scope: heroRef });

  const needsPlaceholders = projects.length < 4;
  const placeholderCount = needsPlaceholders ? 4 - projects.length : 0;

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative flex min-h-screen flex-col items-center justify-center px-6"
      >
        <div className="text-center">
          <img 
            src="/logo.jpg" 
            alt="Flame Vision" 
            className="hero-logo mx-auto mb-8 h-20 w-auto md:h-28"
          />
          <h1 className="hero-title text-6xl font-black uppercase tracking-tighter md:text-8xl lg:text-9xl">
            Flame Vision
          </h1>
          <div className="hero-subtitle mb-10 mt-6 flex flex-col items-center gap-3">
            <span className="text-xs uppercase tracking-[0.3em] text-neutral-500">
              Creative Direction
            </span>
            <RotatingText />
          </div>
          <div className="hero-cta flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="#works"
              className="border border-white bg-white px-8 py-3 text-sm font-bold uppercase tracking-widest text-black transition-all duration-300 hover:border-blue-900 hover:bg-blue-900 hover:text-white"
            >
              View Work
            </a>
            <a
              href="https://www.instagram.com/flvmevision?igsh=M3d0aGFnMG5uNHhv"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm uppercase tracking-widest text-neutral-400 transition-colors hover:text-white"
            >
              <Camera size={18} />
              Instagram
            </a>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="text-neutral-700" size={24} />
        </div>
      </section>

      {/* Works Section */}
      <section id="works" className="px-6 py-24 md:px-12 lg:px-24">
        <div className="mb-16">
          <h2 className="text-4xl font-bold uppercase tracking-tight md:text-5xl">
            Selected Works
          </h2>
          <div className="mt-4 h-1 w-20 bg-white" />
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
            {Array.from({ length: placeholderCount }).map((_, i) => (
              <div
                key={`placeholder-${i}`}
                className="flex aspect-4/3 flex-col items-center justify-center border border-neutral-800 bg-black"
              >
                <span className="text-lg font-medium tracking-widest text-neutral-600">
                  Coming Soon...
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-900 px-6 py-12 md:px-12">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-sm text-neutral-600">
            © {new Date().getFullYear()} Flame Vision. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a
              href="https://www.instagram.com/flvmevision?igsh=M3d0aGFnMG5uNHhv"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-600 transition-colors hover:text-white"
            >
              <Camera size={20} />
            </a>
            <a
              href="mailto:contact@flamevision.com"
              className="text-neutral-600 transition-colors hover:text-white"
            >
              <Mail size={20} />
            </a>
            <a
              href="/admin"
              className="text-neutral-600 transition-colors hover:text-white text-sm uppercase tracking-widest"
            >
              Admin
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}